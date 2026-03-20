__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'LiveTCPlayer',
  props: {
    streamUrl: {
      type: String,
      default: ''
    },
    tcLiveLicenseUrl: {
      type: String,
      default: ''
    },
    customClass: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      isLoading: false,
      error: '',
      muted: true,
      playerInstance: null
    };
  },
  computed: {
    showControls() {
      return !!(this.streamUrl && this.tcLiveLicenseUrl);
    },
    unavailableText() {
      const hasTranslateFn = typeof this.$te === 'function' ? this.$te('gameControl.liveUnavailable') : false;
      if (hasTranslateFn && typeof this.$t === 'function') {
        return this.$t('gameControl.liveUnavailable');
      }
      return 'Live stream unavailable';
    }
  },
  watch: {
    streamUrl() {
      this.handleSourceChange();
    },
    tcLiveLicenseUrl() {
      this.handleSourceChange();
    }
  },
  mounted() {
    this.handleSourceChange();
  },
  beforeDestroy() {
    this.destroyPlayer();
  },
  methods: {
    handleSourceChange() {
      console.log('streamUrl', this.streamUrl);
      console.log('tcLiveLicenseUrl', this.tcLiveLicenseUrl);
      if (!this.streamUrl || !this.tcLiveLicenseUrl) {
        this.destroyPlayer();
        return;
      }
      this.$nextTick(() => {
        this.startPlay();
      });
    },
    startPlay() {
      if (!this.streamUrl || !this.tcLiveLicenseUrl) {
        this.error = this.unavailableText;
        return;
      }
      if (!window.TCPlayer) {
        this.error = 'TCPlayer script not loaded';
        return;
      }
      const container = this.$refs.playerContainer;
      if (!container) {
        return;
      }
      this.isLoading = true;
      this.error = '';
      this.destroyPlayer();
      const playerId = 'tcplayer-' + Date.now();
      container.innerHTML = `<video id="${playerId}" style="width:100%;height:100%;object-fit:contain;object-position:center;" preload="auto" autoplay playsinline webkit-playsinline></video>`;
      try {
        const player = new window.TCPlayer(playerId, {
          sources: [{
            src: this.streamUrl,
            type: 'webrtc'
          }],
          licenseUrl: this.tcLiveLicenseUrl,
          autoplay: true,
          muted: this.muted,
          poster: '',
          width: '100%',
          height: '100%',
          webrtcConfig: {
            connectRetryCount: 30,
            connectRetryDelay: 1,
            receiveVideo: true,
            receiveAudio: true,
            showLog: true
          },
          controls: false,
          language: 'en'
        });
        player.on('error', err => {
          console.error('tcplayer error:', err);
          this.error = 'Live stream error';
          const errorLayer = container.querySelector('.vjs-error-display');
          if (errorLayer) {
            errorLayer.style.display = 'none';
          }
          const loadingLayer = container.querySelector('.tcp-loading-spinner');
          if (loadingLayer) {
            loadingLayer.style.display = 'none';
          }
          this.destroyPlayer();
        });
        this.playerInstance = player;
      } catch (err) {
        console.error('Failed to create TCPlayer:', err);
        this.error = 'Failed to initialize live stream';
      } finally {
        this.isLoading = false;
      }
    },
    destroyPlayer() {
      if (this.playerInstance) {
        try {
          this.playerInstance.pause && this.playerInstance.pause();
          this.playerInstance.dispose && this.playerInstance.dispose();
        } catch (err) {
          console.warn('Error disposing TCPlayer', err);
        }
        this.playerInstance = null;
      }
      if (this.$refs.playerContainer) {
        this.$refs.playerContainer.innerHTML = '';
      }
    },
    toggleMute() {
      this.muted = !this.muted;
      if (this.playerInstance && this.playerInstance.muted) {
        this.playerInstance.muted(this.muted);
      }
    }
  }
});
