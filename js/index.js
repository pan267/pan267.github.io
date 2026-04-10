// ================chat==================
pool = $('.pool');
cc = $('.chat').outerWidth(true);
function cm() {
    pool.animate({ left: -cc }, 2000, 'linear', function () {
        pool.css('left', 0);
        $('.chat').first().appendTo(pool);
        cm();
    });
};

cm();

pool.hover(
    function () {
        i = true;
        pool.stop(true);
    },
    function () {
        i = false;
        cm();
    }
);

nn = 5564;

function chat() {
    i = $('input[name="usi"]:checked').val();
    c = $('#usc').val();
    n = $('#usn').val();
    if (c == '' || n == '') {
        roo();
        r.append(`
            <div class="ro my-2">
          <div class="rosay my-2">
            您的資料尚未填寫完整，請檢查後再送出<br><div class="abtn mt-2 ml-5" onclick="f2()">繼續填寫<span><i class="fa fa-arrow-up"></i></span></div>
          </div>
        </div>
        `);
        roa();
    } else {
        nn += 222;
        $('html,body').animate({
            scrollTop: $('#s5').offset().top
        }, 500);
        pool.append(`
             <div class="chat mx-2 p-3">
          <div class="if ac">
            `+ i + `
          </div>
          <div>
            <div class="user">`+ n + `</div>
            <p>`+ c + `</p>
          </div>
        </div>
        `);
        setTimeout(function () {
            roo();
            r.append(`
            <div class="ro my-2">
          <div class="rosay my-2">
            留言成功！您的留言在<span class="ic b">芳言留言板</span>中滾動↖<br>您的抽獎編號為<span class="mc b n">`+ nn + `</span>，中獎訊息我們將會發簡訊通知，祝您中獎！
          </div>
        </div>
        `);
            roa();
        }, 600);
        $('#usc').val("");
        $('#usn').val("");
    }
};
// ================ani==================
$('.aan').click(function () {
    a = $(this).attr('href');
    m = $(a).offset().top;
    $('html,body').animate({
        scrollTop: m - 50
    }, 500);
});

$('.sb,.nav-link').hover(function () {
    $(this).find('span').toggleClass('fa-shake');
});

$(window).on('scroll', function () {
    cs = $(this).scrollTop();
    if ($(window).width() > 1500) {
        if (cs == 0) {
            $('.navbar').css('width', '85%');
            $('.navbar').css('left', '7.5%');
            $('.navbar').css('top', '15px');
            $('.navbar').css('border-radius', '100px');
        } else {
            $('.navbar').css('width', '80%');
            $('.navbar').css('left', '10%');
            $('.navbar').css('top', '0px');
            $('.navbar').css('border-radius', '0 0 20px 20px');
        }
    } else {
        $('.navbar').css('width', '100%');
        $('.navbar').css('left', '0%');
        $('.navbar').css('top', '0px');
        $('.navbar').css('border-radius', '0 0 20px 20px');
    }

    $('.an').each(function () {
        st = $(this).offset().top;
        wd = $(window).scrollTop() + $(window).height() / 2 + 350;
        if (st < wd) {
            $(this).addClass('f');
        } else {
            $(this).removeClass('f');
        }
    })
});

$('.an').addClass('f');
// ================modal==================
$(window).click(function (i) {
    if ($(i.target).hasClass('modal')) {
        $('.modal').fadeOut();
    };
});
$('.cabtn').click(function () {
    $('.modal').fadeOut();
});

$('.modal').css('display', 'none');

ll = 0;
function login() {
    ll = 1;
    $('#login').fadeIn();
    $('#lobtn').html('已登入<span><i class="fa fa-check"></i></span>');
    $('#licon').html('<i class="fa fa-user-check ic"></i>');
};

function lo() {
    $('.modal').fadeOut();
    roc();
    setTimeout(function () {
        if (sho == 1) {
            shop();
        } else if (sho == 2) {
            roo();
            f2();
        }
        sho = 0;
    }, 600);
};

$('.abtn').click(function () {
    m = $(this).data('modal');
    $(m).fadeIn();
});
// ================robot==================
function roo() {
    $('.roo').css('display', 'none');
    $('.roc').css('display', 'flex');
    $('.robox').fadeIn();
};
function roc() {
    $('.roc').css('display', 'none');
    $('.roo').css('display', 'flex');
    $('.robox').fadeOut();
};

roc();

r =
    $('.rot');
function roa() {
    r.animate({
        scrollTop: r[0].scrollHeight
    }, 600);
};

function ans() {
    w = $('#box').text();
    k1 = ['暢銷', '排行', '熱銷'];
    k2 = ['留言'];
    k3 = ['轉接', '電話', '客服', '地址'];
    k4 = ['茶', '商品', '購物'];
    k5 = ['故事', '企業', '關於', '介紹'];
    k6 = ['資訊', '特報', '新聞', '文章'];
    a1 = new RegExp(k1.join("|"), "i");
    a2 = new RegExp(k2.join("|"), "i");
    a3 = new RegExp(k3.join("|"), "i");
    a4 = new RegExp(k4.join("|"), "i");
    a5 = new RegExp(k5.join("|"), "i");
    a6 = new RegExp(k6.join("|"), "i");
    if (w != '') {
        r.append(`
            `);
        if (a1.test(w)) {
            $('html,body').animate({
                scrollTop: $('#s3').offset().top
            }, 500);
            setTimeout(function () {
                roo();
                r.append(`
                        <div class="ro my-2">
                        <div class="rosay my-2">
                        我看看...目前最熱銷的茶飲是：<span class="ic b n">`+ pdn[hot] + `</span>
                        </div>
                        </div>
                        `);
                roa();
            }, 600);

        } else if (a3.test(w)) {
            $('html,body').animate({
                scrollTop: $('#footer').offset().top
            }, 500);
            setTimeout(function () {
                roo();
                r.append(`
                            <div class="ro my-2">
                            <div class="rosay my-2">
                            這是我們的客服電話<span class="ic n b">+886-918-771-713</span>，若有任何疑問，歡迎向我們諮詢！
                            </div>
                            </div>
                            `);
                roa();
            }, 600);
        } else if (a4.test(w)) {
            $('html,body').animate({
                scrollTop: $('#s2').offset().top
            }, 500);
            setTimeout(function () {
                roo();
                r.append(`
                            <div class="ro my-2">
                            <div class="rosay my-2">
                            我們有別於一般的有機茶種植農戶，施用非常大量有機肥的茶園管理，我們以有機野放農法栽種，讓茶樹自然吸收天地精華，茶樹為了生存而更加堅韌。
                            </div>
                            </div>
                            `);
                roa();
            }, 600);
        } else if (a5.test(w)) {
            $('html,body').animate({
                scrollTop: $('#s1').offset().top
            }, 500);
            setTimeout(function () {
                roo();
                r.append(`
                            <div class="ro my-2">
                            <div class="rosay my-2">
                            谷芳有機茶園源自清朝同治十年，1871年，六代傳承，茶園與衛生安全星級製茶廠皆通過慈心有機驗證與綠色保育標章，全台第一間取得合法農產品初級加工場證，有機天然的茶園管理、乾淨專業的製程、茶葉品質堅持做到最好，最幸福的就是全家人可以在一起為友善土地、守護地球而努力。不使用任何的化學農藥、化學肥料、除草劑、生長激素、沒有鄰園污染，住在茶園裡的小綠葉蟬數量非常多，茶葉被牠們咬過之後，都會帶有潤甜蜜香，友善環境、守護地球，大自然共存共生，茶樹在如此環境裡生存，不貪心、不強求、與生態共享資源。
                            </div>
                            </div>
                            `);
                roa();
            }, 600);
        } else if (a6.test(w)) {
            $('html,body').animate({
                scrollTop: $('#s4').offset().top
            }, 500);
            setTimeout(function () {
                roo();
                r.append(`
                            <div class="ro my-2">
                            <div class="rosay my-2">
                            我們榮獲全台首座　「谷芳有機茶園」！我們虛心受教，努力向前，響應SDGs永續發展政策，讓更多人愛上永續。
                            </div>
                            </div>
                            `);
                roa();
            }, 600);
        } else if (a2.test(w)) {
            if (ll == 0) {
                roo();
                r.append(`
                    <div class="ro my-2">
                  <div class="rosay my-2">
                    尚未登入，您必須先登入後才能使用此功能...或許，您可以試試<br><div class="abtn mt-2 ml-5" onclick="login()">一鍵登入<span><i class="fa fa-check"></i></span></div>
                  </div>
                </div>
                `);
                roa();
                sho = 2;
            } else {
                $('.roform').css('display', 'block');
                r.animate({
                    scrollTop: 350
                }, 500);
            }
        } else {
            r.append(`
                            <div class="ro my-2">
                            <div class="rosay my-2">
                            小芳AI思考中...或許您可以問我"<span class="ic b">谷芳好茶</span>"、"<span class="ic b">谷芳故事</span>"，或是"<span class="ic b">谷芳特報</span>"...
                            </div>
                            </div>
                            `);
            roa();
        }
    }
    $('#box').html("");
};
$('.roform').css('display', 'none');

function keyin(event) {
    if (event.which == 13) {
        ans();
    }
};

function f1() {
    $('#box').html('暢銷好茶');
    ans();
};
function f2() {
    $('#box').html('我要留言');
    ans();
};
function f3() {
    $('#box').html('轉接客服');
    ans();
};
// ================shop==================
pdn = ['蜜香紅茶', '香檳白茶', '東方美人茶', '梨山高山茶'];
pdp = [400, 400, 400, 500];
function shopc() {
    $('.buy,.buyn').fadeOut();
    pdi = [0, 0, 0, 0];
    ti = 0;
    tm = 0;
};

shopc();

$('.ca').each(function (i) {
    $(this).click(function () {
        $('.buy').eq(i).fadeIn();
        $('.buyn').fadeIn();
        pdi[i] += 1;
        $('.pdi').eq(i).html(pdi[i]);
    });
});
$('.plus').each(function (i) {
    $(this).click(function () {
        pdi[i] += 1;
        $('.pdi').eq(i).html(pdi[i]);
    });
});
$('.minus').each(function (i) {
    $(this).click(function () {
        if (pdi[i] < 2) {
            pdi[i] = 0;
            $('.pdi').eq(i).html(pdi[i]);
            $('.buy').eq(i).fadeOut();
        } else {
            pdi[i] -= 1;
            $('.pdi').eq(i).html(pdi[i]);
        }
        if (pdi[0] == 0 && pdi[1] == 0 && pdi[2] == 0 && pdi[3] == 0) {
            $('.buyn').fadeOut();
        }
    });
});

n = 0;
lk = 100;
barw = [98, 76, 87, 77];
hot = 0;
function shop() {
    if (ll == 0) {
        roo();
        r.append(`
            <div class="ro my-2">
          <div class="rosay my-2">
            尚未登入，您必須先登入後才能使用此功能...或許，您可以試試<br><div class="abtn mt-2 ml-5" onclick="login()">一鍵登入<span><i class="fa fa-check"></i></span></div>
          </div>
        </div>
        `);
        roa();
        sho = 1;
    } else {
        for (let i = 0; i < pdi.length; i++) {
            tm += pdi[i] * pdp[i];
            ti += pdi[i];
            barw[i] += pdi[i];
            if (n < barw[i]) {
                n = barw[i];
                hot = i;
            }
        }
        $('#tm').html(tm);
        $('#ti').html(ti);
        $('#shop').fadeIn();
        $('html,body').animate({
            scrollTop: $('#s3').offset().top
        }, 500);
    }
};

function coc() {
    $('.modal').fadeOut();
    if (barw[hot] > lk) {
        lk += 10
    }
    uc();
    shopc();
};

// ================chart==================
bar = document.querySelectorAll('.barb');
function uc() {
    bar.forEach(function (i, a) {
        b = i.querySelector('.bar');
        w = barw[a] / lk;
        b.style.width = `${w * 100}%`;
        $('.bart').eq(a).html(barw[a]);
    });
    $('#hot').html(pdn[hot]);
};
uc();