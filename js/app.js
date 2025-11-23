var app = new Vue({
    el: "#app",

    data: {
        tab: "home",
        loading: true,
        error: null,

        editKode: null,

        upbjjList: [],
        kategoriList: [],
        pengirimanList: [],
        paketList: [],
        stokList: [],
        trackingList: [],
    },

    async created() {
        const savedTab = localStorage.getItem("activeTab");
        if (savedTab) {
            this.tab = savedTab;
        }

        try {
            const data = await ApiService.load();
            if (!data) throw new Error("JSON kosong.");

            this.upbjjList = data.upbjjList;
            this.kategoriList = data.kategoriList;
            this.pengirimanList = data.pengirimanList;
            this.paketList = data.paket;
            this.stokList = data.stok;
            this.trackingList = data.tracking;

        } catch (err) {
            console.error(err);
            this.error = "Gagal memuat data JSON.";
        }

        this.loading = false;
    },

    methods: {
        setTab(menu) {
            this.tab = menu;
            localStorage.setItem("activeTab", menu);
        },

        handleNewDO(dataDO) {
            this.trackingList.push(dataDO);
        },

        openModal(config = {}) {
            this.$refs.modal.open(config);
        }
    }
});
