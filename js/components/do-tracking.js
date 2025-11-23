Vue.component("do-tracking", {
    template: `#do-tracking-template`, // ⚠️ TEMPLATE TIDAK DI-FETCH, LANGSUNG PAKAI ID

    data() {
        return {
            searchValue: "",
            hasilDO: null,
            noDO: null,
            statusBaru: "",

            form: {
                nim: "",
                nama: "",
                ekspedisi: "",
                paket: ""
            },

            paketList: [],
            pengirimanList: [],
            trackingList: []
        };
    },

    mounted() {
        // Ambil data global dari root Vue
        this.paketList = this.$root.paketList;
        this.pengirimanList = this.$root.pengirimanList;
        this.trackingList = this.$root.trackingList;
    },

    computed: {
        paketDipilih() {
            return this.paketList.find(p => p.kode === this.form.paket) || null;
        }
    },

    methods: {
        // CARI DO
        cariDO() {
            const val = this.searchValue.trim().toLowerCase();
            if (!val) return;

            let found = null;
            let foundNo = null;

            this.trackingList.forEach(item => {
                const kodeDO = Object.keys(item)[0];
                const data = item[kodeDO];

                const matchDO = kodeDO.toLowerCase().includes(val);
                const matchNIM = data.nim.toLowerCase().includes(val);

                if (matchDO || matchNIM) {
                    found = data;
                    foundNo = kodeDO;
                }
            });

            if (found) {
                this.hasilDO = found;
                this.noDO = foundNo;
            } else {
                alert("DO tidak ditemukan.");
                this.hasilDO = null;
                this.noDO = null;
            }
        },

        resetSearch() {
            this.searchValue = "";
            this.hasilDO = null;
            this.noDO = null;
        },

        tambahStatus() {
            if (!this.statusBaru || !this.hasilDO) return;

            const waktu = new Date().toLocaleString("id-ID", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });

            this.hasilDO.perjalanan.push({
                waktu,
                keterangan: this.statusBaru
            });

            this.statusBaru = "";
            alert("Status perjalanan ditambahkan.");
        },

        // generate nomor DO
        generateNoDO() {
            let max = 1;

            this.trackingList.forEach(item => {
                const kode = Object.keys(item)[0];
                const num = parseInt(kode.replace("DO2025-", ""), 10);
                if (num >= max) max = num + 1;
            });

            return "DO2025-" + String(max).padStart(4, "0");
        },

        buatDO() {
            if (!this.form.nim || !this.form.nama || !this.form.ekspedisi || !this.form.paket) {
                alert("Semua field harus diisi.");
                return;
            }

            const newDO = this.generateNoDO();
            this.noDO = newDO;

            const paketData = this.paketList.find(p => p.kode === this.form.paket);

            const tanggal = new Date();
            const tanggalStr = tanggal.toLocaleDateString("id-ID", {
                day: "2-digit",
                month: "long",
                year: "numeric"
            });

            const obj = {};
            obj[newDO] = {
                nim: this.form.nim,
                nama: this.form.nama,
                ekspedisi: this.form.ekspedisi,
                tanggalKirim: tanggalStr,
                paket: this.form.paket,
                total: paketData.harga,
                status: "Dalam Perjalanan",
                perjalanan: []
            };

            this.trackingList.push(obj);

            alert("DO baru berhasil dibuat.");
            this.resetForm();
        },

        resetForm() {
            this.form = {
                nim: "",
                nama: "",
                ekspedisi: "",
                paket: ""
            };
        }
    }
});
