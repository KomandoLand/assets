$(function() {
    /* source: https://gist.github.com/mrgcohen/5062352 */
    window.query_cache = {};
    var searching;
    var $cariPrajurit = $("#cari_prajurit");

    $cariPrajurit.typeahead({
        /* hint:false — input bayangan .tt-hint merusak tata letak kotak cari di header. */
        hint: false,
        highlight: true,
        minLength: 3,
    }, {
        source: function(query, syncResults, asyncResults) {
            /*
             * Wajib 3 argumen. typeahead.js 0.11.1 menandai source sebagai
             * "async" hanya bila source.length > 2 (Dataset.update). Dengan
             * 2 argumen, update() langsung memanggil sync([]) sehingga hasil
             * AJAX yang datang belakangan dibuang dan dropdown tak pernah tampil.
             * Jadi hasil AJAX dikirim lewat argumen ke-3 (asyncResults).
             *
             * Sebaliknya, hasil yang sudah tersedia saat ini juga (cache /
             * daftar kosong) WAJIB lewat argumen ke-2 (syncResults). Dataset.update()
             * memanggil `!syncCalled && sync([])` setelah source() selesai, dan
             * sync([]) itu menjalankan _overwrite() yang mengosongkan menu —
             * jadi apa pun yang dikirim ke asyncResults secara sinkron langsung
             * terhapus lagi (ini sebabnya query yang sudah di-cache tampil kosong).
             */
            /* Minimal 3 huruf — samakan dengan placeholder header & guard server. */
            if (query.length < 3) {
                syncResults([]);
                return;
            }

            /* if in cache use cached value, if don't wanto use cache remove this if statement */
            if (query_cache[query]) {
                syncResults(query_cache[query]);
                return;
            }

            clearTimeout(searching);

            searching = setTimeout(function() {
                $.ajax({
                    url: base_url + 'prajurit/typeahead',
                    dataType: "json",
                    type: "POST",
                    data: {
                        max_rows: 15,
                        q: query
                    },
                    success: function(data) {
                        var rows = $.isArray(data) ? data : [];
                        var return_list = [];
                        for (var i = 0; i < rows.length; i++) {
                            return_list.push({
                                id: rows[i].id,
                                value: rows[i].nrp + " - " + rows[i].nama,
                                nrp: rows[i].nrp,
                                nama: rows[i].nama,
                            });
                        }
                        query_cache[query] = return_list;
                        asyncResults(return_list);
                    },
                    /* Tanpa ini, request gagal membuat dataset menggantung di template pending. */
                    error: function() {
                        asyncResults([]);
                    },
                });
            }, 200); /* 200 ms */
        },
        /* 0.11.1: Dataset membaca (o.display || o.displayKey) dan limit (bukan items). */
        display: 'value',
        limit: 15,
        templates: {
            pending: '<div class="tt-empty">Mencari prajurit&hellip;</div>',
            notFound: '<div class="tt-empty">Prajurit tidak ditemukan</div>',
        },
    });

    /*
     * 0.11.1 tidak punya opsi `onselect`; opsi tak dikenal diabaikan tanpa error,
     * sehingga klik pada saran tidak melakukan apa pun. Pemilihan ditangani lewat
     * event typeahead:select (klik / Enter) dan typeahead:autocomplete (Tab).
     */
    $cariPrajurit.on('typeahead:select typeahead:autocomplete', function(ev, obj) {
        if (!obj || !obj.nrp) {
            return;
        }
        window.location.href = base_url + 'prajurit/detail/' + encodeURIComponent(obj.nrp);
    });
});

!(function($) {
    "use strict";
    var MainApp = function() {};

    MainApp.prototype.initLoader = function() {
        /* Preloader */
        $(window).on("load", function() {
            $("#status").fadeOut();
            $("#preloader").delay(250).fadeOut("slow");
        });
    };
    (MainApp.prototype.init = function() {
        this.initLoader();
    }),
    /* init */
    ($.MainApp = new MainApp()),
    ($.MainApp.Constructor = MainApp);
})(window.jQuery),
/* initializing */
(function($) {
    "use strict";
    $.MainApp.init();
})(window.jQuery);