"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { io, type Socket } from "socket.io-client";
import {
  OFFICIAL_AVATARS,
  type VibeProfile,
} from "@/lib/vibematch-profile";
import {
  AVATAR_SYNC_PREFIX,
  CAM_STATE_PREFIX,
  parseAvatarSync,
  parseCamState,
} from "@/lib/chat-media";

export type ConnectionState = "connecting" | "connected" | "disconnected";
export type MatchStatus = "idle" | "searching" | "matched" | "peer_left";
export type CallStatus = "idle" | "ringing" | "incoming" | "active";
export type CallType = "audio" | "video";

export interface PeerInfo {
  name: string;
  gender: string;
}

export interface ChatMessage {
  id: string;
  sender: "me" | "peer" | "system";
  text: string;
  timestamp: number;
}

export interface IncomingCallInfo {
  matchId: string;
  callType: CallType;
  callerName: string;
}

export interface FloatingReaction {
  id: string;
  emoji: string;
}

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
  ],
};

/**
 * Manages the Socket.IO connection, Redis matchmaking queue, ephemeral chat,
 * call signaling, and WebRTC peer connection matching the VibeMatch Node server.
 */
export function useVibeSocket(
  socketUrl: string,
  userId: string,
  avatarId: number
) {
  const socketRef = useRef<Socket | null>(null);
  const avatarIdRef = useRef<number>(avatarId);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const remoteStreamRef = useRef<MediaStream | null>(null);
  const pendingCandidatesRef = useRef<RTCIceCandidateInit[]>([]);
  const activeMatchIdRef = useRef<string | null>(null);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [connectionInfo, setConnectionInfo] = useState<{
    url: string;
    state: ConnectionState;
  }>({ url: "", state: "connecting" });
  const connectionState: ConnectionState =
    !socketUrl || !userId || connectionInfo.url !== socketUrl
      ? "connecting"
      : connectionInfo.state;
  const [onlineCount, setOnlineCount] = useState<number>(1);
  const [matchStatus, setMatchStatus] = useState<MatchStatus>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [limitNotice, setLimitNotice] = useState<{
    message: string;
    resetsInSeconds?: number;
  } | null>(null);
  const [matchId, setMatchId] = useState<string | null>(null);
  const [peer, setPeer] = useState<PeerInfo | null>(null);
  const [peerAvatarId, setPeerAvatarId] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    avatarIdRef.current = avatarId;
  }, [avatarId]);
  const [peerTyping, setPeerTyping] = useState<boolean>(false);

  const [callStatus, setCallStatus] = useState<CallStatus>("idle");
  const [callType, setCallType] = useState<CallType>("audio");
  const [incomingCall, setIncomingCall] = useState<IncomingCallInfo | null>(
    null
  );
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isMicMuted, setIsMicMuted] = useState<boolean>(false);
  const [isCameraOff, setIsCameraOff] = useState<boolean>(false);
  const [peerCameraOff, setPeerCameraOff] = useState<boolean>(false);
  const [hasRemoteVideo, setHasRemoteVideo] = useState<boolean>(false);
  const [reactions, setReactions] = useState<FloatingReaction[]>([]);
  const [mediaError, setMediaError] = useState<string | null>(null);

  const cleanupMediaAndRtc = useCallback(() => {
    if (pcRef.current) {
      pcRef.current.onicecandidate = null;
      pcRef.current.ontrack = null;
      pcRef.current.close();
      pcRef.current = null;
    }
    if (localStreamRef.current) {
      for (const track of localStreamRef.current.getTracks()) {
        track.stop();
      }
      localStreamRef.current = null;
    }
    remoteStreamRef.current = null;
    pendingCandidatesRef.current = [];
    setLocalStream(null);
    setRemoteStream(null);
    setIsMicMuted(false);
    setIsCameraOff(false);
    setPeerCameraOff(false);
    setHasRemoteVideo(false);
  }, []);

  const ensurePeerConnection = useCallback(
    (currentMatchId: string, stream: MediaStream) => {
      if (pcRef.current) {
        pcRef.current.close();
      }
      const pc = new RTCPeerConnection(RTC_CONFIG);
      pcRef.current = pc;

      for (const track of stream.getTracks()) {
        pc.addTrack(track, stream);
      }

      const incomingStream = new MediaStream();
      remoteStreamRef.current = incomingStream;
      setRemoteStream(incomingStream);

      pc.ontrack = (event) => {
        if (event.track.kind === "video") {
          setHasRemoteVideo(true);
          event.track.onended = () => setHasRemoteVideo(false);
        }
        if (event.streams && event.streams[0]) {
          const stream = event.streams[0];
          remoteStreamRef.current = stream;
          setRemoteStream(stream);
          if (stream.getVideoTracks().length > 0) {
            setHasRemoteVideo(true);
          }
        } else {
          incomingStream.addTrack(event.track);
          setRemoteStream(incomingStream);
        }
      };

      pc.onicecandidate = (event) => {
        if (event.candidate && socketRef.current) {
          socketRef.current.emit("webrtc:ice-candidate", {
            matchId: currentMatchId,
            candidate: event.candidate.toJSON(),
          });
        }
      };

      return pc;
    },
    []
  );

  const acquireLocalMedia = useCallback(async (type: CallType) => {
    setMediaError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: type === "video",
      });
      localStreamRef.current = stream;
      setLocalStream(stream);
      setIsMicMuted(false);
      setIsCameraOff(type !== "video");
      return stream;
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Camera/microphone permission denied.";
      setMediaError(msg);
      return null;
    }
  }, []);

  const pushReaction = useCallback((emoji: string) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setReactions((prev) => [...prev.slice(-6), { id, emoji }]);
    setTimeout(() => {
      setReactions((prev) => prev.filter((item) => item.id !== id));
    }, 1500);
  }, []);

  useEffect(() => {
    if (!socketUrl || !userId) return;

    const socket = io(socketUrl, {
      auth: { userId },
      query: { userId },
      transports: ["polling", "websocket"],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: Infinity,
    });
    socketRef.current = socket;

    const handleOnlineCount = (payload: { count?: number; total?: number }) => {
      const next = payload?.count ?? payload?.total;
      if (typeof next === "number" && Number.isFinite(next)) {
        setOnlineCount(Math.max(1, next));
      }
    };

    socket.on("connect", () => {
      setConnectionInfo({ url: socketUrl, state: "connected" });
      socket.emit("online:get");
    });

    socket.on("disconnect", () => {
      setConnectionInfo({ url: socketUrl, state: "disconnected" });
    });

    socket.on("connect_error", () => {
      setConnectionInfo({ url: socketUrl, state: "disconnected" });
    });

    socket.on("online:count", handleOnlineCount);
    socket.on("users:online", handleOnlineCount);

    socket.on("match:waiting", (data: { message?: string }) => {
      setMatchStatus("searching");
      setStatusMessage(
        data?.message || "Searching for a gender-matched partner..."
      );
    });

    socket.on(
      "match:limit_reached",
      (data: { message?: string; resetsInSeconds?: number }) => {
        setLimitNotice({
          message:
            data?.message ||
            "Daily cross-gender limit reached. Try matching with Other!",
          resetsInSeconds: data?.resetsInSeconds,
        });
      }
    );

    socket.on(
      "match:found",
      (data: {
        matchId: string;
        peer: PeerInfo;
        reconnected?: boolean;
      }) => {
        activeMatchIdRef.current = data.matchId;
        setMatchId(data.matchId);
        setPeer(data.peer);
        if (!data.reconnected) {
          setPeerAvatarId(null);
        }
        setMatchStatus("matched");
        setLimitNotice(null);
        setStatusMessage("");
        setPeerTyping(false);

        // Sync our selected avatar with the matched peer without showing it in chat
        socket.emit("chat:send", {
          matchId: data.matchId,
          message: `${AVATAR_SYNC_PREFIX}${avatarIdRef.current}`,
        });

        setMessages((prev) =>
          data.reconnected && prev.length > 0
            ? prev
            : [
                {
                  id: `sys_${Date.now()}`,
                  sender: "system",
                  text: `Connected with ${data.peer.name} (${data.peer.gender}). Say hi or start a free HD call!`,
                  timestamp: Date.now(),
                },
              ]
        );
      }
    );

    socket.on("match:peer_reconnected", () => {
      setMessages((prev) => [
        ...prev,
        {
          id: `sys_reconn_${Date.now()}`,
          sender: "system",
          text: "Partner reconnected.",
          timestamp: Date.now(),
        },
      ]);
    });

    socket.on("match:peer_left", (data: { reason?: string }) => {
      cleanupMediaAndRtc();
      setCallStatus("idle");
      setIncomingCall(null);
      setMatchStatus("peer_left");
      setPeerTyping(false);
      setStatusMessage(data?.reason || "Partner left the chat.");
      setMessages((prev) => [
        ...prev,
        {
          id: `sys_left_${Date.now()}`,
          sender: "system",
          text: data?.reason || "Partner left the chat.",
          timestamp: Date.now(),
        },
      ]);
    });

    socket.on(
      "chat:receive",
      (data: { message: string; timestamp?: number }) => {
        if (!data?.message) return;
        const syncedAvatar = parseAvatarSync(data.message);
        if (syncedAvatar !== null) {
          if (syncedAvatar < OFFICIAL_AVATARS.length) {
            setPeerAvatarId(syncedAvatar);
          }
          return;
        }
        const camOn = parseCamState(data.message);
        if (camOn !== null) {
          setPeerCameraOff(!camOn);
          return;
        }
        setPeerTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: `peer_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            sender: "peer",
            text: data.message,
            timestamp: data.timestamp || Date.now(),
          },
        ]);
      }
    );

    socket.on("chat:peer_typing", (data: { isTyping?: boolean }) => {
      setPeerTyping(Boolean(data?.isTyping));
    });

    socket.on("call:ringing", () => {
      setCallStatus("ringing");
    });

    socket.on("call:incoming", (data: IncomingCallInfo) => {
      setIncomingCall(data);
      setCallType(data.callType || "audio");
      setCallStatus("incoming");
    });

    socket.on("call:accepted", async (data: { matchId: string }) => {
      const mId = data?.matchId || activeMatchIdRef.current;
      const pc = pcRef.current;
      if (!mId || !pc) return;
      setCallStatus("active");
      try {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit("webrtc:offer", { matchId: mId, sdp: offer });
      } catch (err) {
        setMediaError(
          err instanceof Error ? err.message : "Failed to start WebRTC offer."
        );
      }
    });

    socket.on("call:connected", () => {
      setCallStatus("active");
      setIncomingCall(null);
    });

    socket.on("call:rejected", (data: { reason?: string }) => {
      cleanupMediaAndRtc();
      setCallStatus("idle");
      setIncomingCall(null);
      setMessages((prev) => [
        ...prev,
        {
          id: `sys_rej_${Date.now()}`,
          sender: "system",
          text: data?.reason || "Call declined.",
          timestamp: Date.now(),
        },
      ]);
    });

    socket.on("call:ended", () => {
      cleanupMediaAndRtc();
      setCallStatus("idle");
      setIncomingCall(null);
    });

    socket.on("call:unavailable", (data: { reason?: string }) => {
      cleanupMediaAndRtc();
      setCallStatus("idle");
      setMediaError(data?.reason || "Call unavailable.");
    });

    socket.on("call:reaction", (data: { emoji?: string }) => {
      if (data?.emoji) {
        pushReaction(data.emoji);
      }
    });

    socket.on(
      "webrtc:offer",
      async (data: { sdp: RTCSessionDescriptionInit }) => {
        const mId = activeMatchIdRef.current;
        const pc = pcRef.current;
        if (!mId || !pc || !data?.sdp) return;
        try {
          await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
          for (const cand of pendingCandidatesRef.current) {
            await pc.addIceCandidate(new RTCIceCandidate(cand));
          }
          pendingCandidatesRef.current = [];
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          socket.emit("webrtc:answer", { matchId: mId, sdp: answer });
        } catch (err) {
          setMediaError(
            err instanceof Error
              ? err.message
              : "Failed to handle WebRTC offer."
          );
        }
      }
    );

    socket.on(
      "webrtc:answer",
      async (data: { sdp: RTCSessionDescriptionInit }) => {
        const pc = pcRef.current;
        if (!pc || !data?.sdp) return;
        try {
          await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
          for (const cand of pendingCandidatesRef.current) {
            await pc.addIceCandidate(new RTCIceCandidate(cand));
          }
          pendingCandidatesRef.current = [];
        } catch (err) {
          setMediaError(
            err instanceof Error
              ? err.message
              : "Failed to handle WebRTC answer."
          );
        }
      }
    );

    socket.on(
      "webrtc:ice-candidate",
      async (data: { candidate: RTCIceCandidateInit }) => {
        const pc = pcRef.current;
        if (!data?.candidate) return;
        if (pc && pc.remoteDescription) {
          try {
            await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
          } catch {
            // Ignore stale ICE candidates
          }
        } else {
          pendingCandidatesRef.current.push(data.candidate);
        }
      }
    );

    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
      cleanupMediaAndRtc();
      socket.disconnect();
      socketRef.current = null;
    };
  }, [socketUrl, userId, cleanupMediaAndRtc, pushReaction]);

  const findMatch = useCallback(
    (profile: VibeProfile) => {
      const socket = socketRef.current;
      if (!socket || !socket.connected) {
        setStatusMessage(
          "Not connected to match server yet. Check server URL or start your backend."
        );
        return;
      }
      cleanupMediaAndRtc();
      setCallStatus("idle");
      setIncomingCall(null);
      setLimitNotice(null);
      setMatchId(null);
      activeMatchIdRef.current = null;
      setPeer(null);
      setPeerAvatarId(null);
      setMessages([]);
      setMatchStatus("searching");
      setStatusMessage("Connecting to a match...");

      socket.emit("match:find", {
        gender: profile.gender,
        targetGender: profile.targetGender,
        userName: profile.name || "Anonymous",
        userId: profile.userId,
      });
    },
    [cleanupMediaAndRtc]
  );

  const leaveMatch = useCallback(() => {
    const socket = socketRef.current;
    if (socket) {
      socket.emit("match:leave");
    }
    cleanupMediaAndRtc();
    activeMatchIdRef.current = null;
    setMatchId(null);
    setPeer(null);
    setPeerAvatarId(null);
    setMessages([]);
    setMatchStatus("idle");
    setCallStatus("idle");
    setIncomingCall(null);
    setStatusMessage("");
    setPeerTyping(false);
  }, [cleanupMediaAndRtc]);

  const sendMessage = useCallback((text: string) => {
    const socket = socketRef.current;
    const mId = activeMatchIdRef.current;
    const trimmed = text.trim();
    if (!socket || !mId || !trimmed) return;

    socket.emit("chat:send", { matchId: mId, message: trimmed });
    socket.emit("chat:typing", { matchId: mId, isTyping: false });
    setMessages((prev) => [
      ...prev,
      {
        id: `me_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        sender: "me",
        text: trimmed,
        timestamp: Date.now(),
      },
    ]);
  }, []);

  const notifyTyping = useCallback((isTyping: boolean) => {
    const socket = socketRef.current;
    const mId = activeMatchIdRef.current;
    if (!socket || !mId) return;
    socket.emit("chat:typing", { matchId: mId, isTyping });
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    if (isTyping) {
      typingTimerRef.current = setTimeout(() => {
        socket.emit("chat:typing", { matchId: mId, isTyping: false });
      }, 2000);
    }
  }, []);

  const initiateCall = useCallback(
    async (type: CallType) => {
      const socket = socketRef.current;
      const mId = activeMatchIdRef.current;
      if (!socket || !mId) return;

      const stream = await acquireLocalMedia(type);
      if (!stream) return;

      setCallType(type);
      ensurePeerConnection(mId, stream);
      socket.emit("call:initiate", { matchId: mId, callType: type });
      setCallStatus("ringing");
    },
    [acquireLocalMedia, ensurePeerConnection]
  );

  const acceptCall = useCallback(async () => {
    const socket = socketRef.current;
    const mId = incomingCall?.matchId || activeMatchIdRef.current;
    const type = incomingCall?.callType || "audio";
    if (!socket || !mId) return;

    const stream = await acquireLocalMedia(type);
    if (!stream) {
      socket.emit("call:reject", { matchId: mId });
      setCallStatus("idle");
      setIncomingCall(null);
      return;
    }

    setCallType(type);
    ensurePeerConnection(mId, stream);
    socket.emit("call:accept", { matchId: mId });
    setCallStatus("active");
    setIncomingCall(null);
  }, [acquireLocalMedia, ensurePeerConnection, incomingCall]);

  const rejectCall = useCallback(() => {
    const socket = socketRef.current;
    const mId = incomingCall?.matchId || activeMatchIdRef.current;
    if (socket && mId) {
      socket.emit("call:reject", { matchId: mId });
    }
    setIncomingCall(null);
    setCallStatus("idle");
  }, [incomingCall]);

  const endCall = useCallback(() => {
    const socket = socketRef.current;
    const mId = activeMatchIdRef.current;
    if (socket && mId) {
      socket.emit("call:end", { matchId: mId });
    }
    cleanupMediaAndRtc();
    setCallStatus("idle");
    setIncomingCall(null);
  }, [cleanupMediaAndRtc]);

  const toggleMic = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const nextMuted = !isMicMuted;
    for (const track of stream.getAudioTracks()) {
      track.enabled = !nextMuted;
    }
    setIsMicMuted(nextMuted);
  }, [isMicMuted]);

  const toggleCamera = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const nextOff = !isCameraOff;
    for (const track of stream.getVideoTracks()) {
      track.enabled = !nextOff;
    }
    setIsCameraOff(nextOff);
    const socket = socketRef.current;
    const mId = activeMatchIdRef.current;
    if (socket && mId) {
      socket.emit("chat:send", {
        matchId: mId,
        message: `${CAM_STATE_PREFIX}${nextOff ? "off" : "on"}`,
      });
    }
  }, [isCameraOff]);

  const sendReaction = useCallback(
    (emoji: string) => {
      const socket = socketRef.current;
      const mId = activeMatchIdRef.current;
      if (!socket || !mId) return;
      socket.emit("call:reaction", { matchId: mId, emoji });
      pushReaction(emoji);
    },
    [pushReaction]
  );

  return {
    connectionState,
    onlineCount,
    matchStatus,
    statusMessage,
    limitNotice,
    matchId,
    peer,
    peerAvatarId,
    messages,
    peerTyping,
    callStatus,
    callType,
    incomingCall,
    localStream,
    remoteStream,
    isMicMuted,
    isCameraOff,
    peerCameraOff,
    hasRemoteVideo,
    reactions,
    mediaError,
    findMatch,
    leaveMatch,
    sendMessage,
    notifyTyping,
    initiateCall,
    acceptCall,
    rejectCall,
    endCall,
    toggleMic,
    toggleCamera,
    sendReaction,
    clearMediaError: () => setMediaError(null),
  };
}
