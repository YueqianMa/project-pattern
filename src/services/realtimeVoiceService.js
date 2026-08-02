/**
 * Real-time Voice Streaming Service (OpenAI Realtime API / Gemini Live Voice Protocol)
 * Connects via WebRTC / WebSocket to stream continuous bi-directional audio.
 */

export class RealtimeVoiceSession {
  constructor({ apiKey, model = 'gpt-4o-realtime-preview', onAudioDelta, onTranscriptDelta, onError }) {
    this.apiKey = apiKey;
    this.model = model;
    this.onAudioDelta = onAudioDelta;
    this.onTranscriptDelta = onTranscriptDelta;
    this.onError = onError;
    this.pc = null;
    this.dc = null;
    this.audioElement = null;
  }

  /**
   * Connect using OpenAI Realtime WebRTC protocol
   */
  async connect() {
    try {
      // Create WebRTC PeerConnection
      this.pc = new RTCPeerConnection();

      // Set up audio element for receiving remote voice from model
      this.audioElement = document.createElement("audio");
      this.audioElement.autoplay = true;

      this.pc.ontrack = (e) => {
        this.audioElement.srcObject = e.streams[0];
      };

      // Capture local microphone stream
      const ms = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.pc.addTrack(ms.getTracks()[0]);

      // Data channel for real-time events
      this.dc = this.pc.createDataChannel("oai-events");
      this.dc.addEventListener("message", (e) => {
        try {
          const event = JSON.parse(e.data);
          if (event.type === 'response.audio_transcript.delta') {
            this.onTranscriptDelta?.(event.delta);
          }
        } catch (err) {
          console.error("DataChannel error", err);
        }
      });

      // Fetch ephemeral token or connect directly
      if (!this.apiKey) {
        throw new Error("OpenAI API Key is required for Realtime Voice API.");
      }

      const offer = await this.pc.createOffer();
      await this.pc.setLocalDescription(offer);

      const baseUrl = "https://api.openai.com/v1/realtime";
      const sdpResponse = await fetch(`${baseUrl}?model=${this.model}`, {
        method: "POST",
        body: offer.sdp,
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/sdp"
        },
      });

      if (!sdpResponse.ok) {
        throw new Error(`Realtime API Connection Failed: ${sdpResponse.statusText}`);
      }

      const answer = {
        type: "answer",
        sdp: await sdpResponse.text(),
      };
      await this.pc.setRemoteDescription(answer);

      return true;
    } catch (err) {
      console.error("Realtime Voice Connection Error:", err);
      this.onError?.(err);
      throw err;
    }
  }

  disconnect() {
    if (this.pc) {
      this.pc.close();
      this.pc = null;
    }
    if (this.audioElement) {
      this.audioElement.srcObject = null;
    }
  }
}
