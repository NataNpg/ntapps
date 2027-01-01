/* NTApps — the CTA form has no backend: it opens a prefilled issue in the
   chosen app's repository, which is where support actually happens. */
(function () {
    "use strict";

    var REPOS = {
        "NTPlay": "NataNpg/NTPlay",
        "NTPlay-gree": "NataNpg/NTPlay-gree",
        "NTFlix": "NataNpg/NTFlix",
        "NTMax": "NataNpg/NTMax",
        "NTV": "NataNpg/NTV",
        "NTG": "NataNpg/NTG",
        "NTZag": "NataNpg/NTZag",
        "NTPlayone": "NataNpg/NTPlay-one",
        "NTPlayblow": "NataNpg/NTPlayblow",
        "NTuber": "NataNpg/NTuber",
        "Velar Browser": "Velar-Labs/Velar-Browser",
        "Lumen": "NataNpg/Navegador--Lumen",
        "Velar DNS": "Velar-Labs/velar-dns",
        "VelarCall": "Velar-Labs/velar-call"
    };

    var $form = $(".form-cta");
    if ($form.length) {
        var selects = $form.find(".nice-select");

        var picked = function ($select) {
            var $opt = $select.find(".option.selected");
            if (!$opt.length) {
                $opt = $select.find(".option:not(.disabled)").first();
            }
            return $.trim($opt.text());
        };

        $form.on("submit", function (e) {
            e.preventDefault();

            var app = picked(selects.eq(0)) || "NTPlay";
            var system = picked(selects.eq(1));
            var name = $.trim($form.find("#cta-nome").val() || "");
            var email = $.trim($form.find("#cta-email").val() || "");
            var question = $.trim($form.find("#cta-duvida").val() || "") || "Dúvida sobre o app.";
            var repo = REPOS[app] || "NataNpg/NTPlay";

            var body = [
                question,
                "",
                "App: " + app,
                "Sistema: " + (system || "não informado"),
                "Nome: " + (name || "não informado"),
                "Email: " + (email || "não informado")
            ].join("\n");

            var url = "https://github.com/" + repo + "/issues/new"
                + "?title=" + encodeURIComponent(app + " — " + question.slice(0, 70))
                + "&body=" + encodeURIComponent(body);

            window.open(url, "_blank", "noopener");
        });
    }

    /* Baixar: nobody types a GitHub URL with a TV remote, so the Downloader
       list lets the visitor copy each APK link with one click instead. */
    var $dlLinks = $(".dl-links");
    if ($dlLinks.length) {
        $dlLinks.on("click", ".dl-copy", function () {
            var $btn = $(this);
            var url = $btn.attr("data-url");
            var done = function () {
                $btn.addClass("is-done").text("COPIADO");
                setTimeout(function () {
                    $btn.removeClass("is-done").text("COPIAR");
                }, 1800);
            };

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(url).then(done, function () {
                    window.prompt("Copie o link:", url);
                });
            } else {
                var $tmp = $("<textarea>").val(url).appendTo("body").select();
                document.execCommand("copy");
                $tmp.remove();
                done();
            }
        });
    }

    $(".action-go-top").on("click", function (e) {
        e.preventDefault();
        $("html, body").animate({ scrollTop: 0 }, 500);
    });
})();
