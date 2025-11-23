Vue.component("app-modal", {
    template: "#tpl-modal",

    data() {
        return {
            show: false,
            title: "",
            message: "",
            confirmLabel: "OK",
            onConfirm: null,

            // NEW: dynamic content
            contentComponent: null,
            contentProps: {}
        };
    },

    methods: {
        // dipanggil dari root
        open(config = {}) {

            this.title = config.title || "Konfirmasi";
            this.message = config.message || "";
            this.confirmLabel = config.confirmLabel || "OK";
            this.onConfirm = config.onConfirm || null;

            // NEW
            this.contentComponent = config.component || null;
            this.contentProps = config.props || {};

            this.show = true;
        },

        close() {
            this.show = false;
        },

        confirm() {
            if (typeof this.onConfirm === "function") {
                this.onConfirm(this.contentProps.model);
            }
            this.show = false;
        }
    }
});
