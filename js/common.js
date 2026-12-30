$(document).ready(function() {
  'use strict';

  var headerOverlay = $(".header__overlay"),
    menuOpenIcon = $("#menu-toggle"),
    menuCloseIcon = $(".nav-icon__close"),
    menuList = $(".main-nav"),
    docsSidebar = $(".docs-sidebar"),
    searchOpenIcon = $(".nav__icon-search"),
    searchCloseIcon = $(".search__close"),
    searchBox = $(".search");

  /* =======================
  // Menu and Search
  ======================= */
  menuOpenIcon.on('click', function() {
    menuOpen();
  });

  // 键盘可达：Enter/Space 触发汉堡
  menuOpenIcon.on('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ' || e.keyCode === 13 || e.keyCode === 32) {
      e.preventDefault();
      menuOpen();
    }
  });

  menuCloseIcon.on('click', function () {
    menuClose();
  });

  searchOpenIcon.on('click', function () {
    searchOpen();
  });

  searchCloseIcon.on('click', function () {
    searchClose();
  });

  headerOverlay.on('click', function () {
    menuClose();
    searchClose();
  });

  function menuOpen() {
    menuList.addClass("is-open");
    // 文档站式布局：移动端目录抽屉与导航共用开关
    if (docsSidebar.length) {
      docsSidebar.addClass("is-open");
      menuOpenIcon.attr("aria-expanded", "true");
      // 焦点入抽屉
      var firstFocusable = docsSidebar.find('a, summary, button, input, [tabindex]:not([tabindex="-1"])').first();
      if (firstFocusable.length) {
        firstFocusable[0].focus();
      } else {
        docsSidebar.attr("tabindex", "-1")[0].focus();
      }
      // Tab 循环（焦点陷阱）
      docsSidebar.on('keydown.drawerTrap', function(e) {
        if (e.key !== 'Tab' && e.keyCode !== 9) return;
        var focusable = docsSidebar.find('a[href], summary, button, input, select, textarea, [tabindex]:not([tabindex="-1"])').filter(':visible');
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1][0];
        if (e.shiftKey) {
          if (document.activeElement === first || !docsSidebar[0].contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
      // body scroll lock（position:fixed 补偿 scrollY，避免 sticky 跳变）
      var scrollY = window.pageYOffset || document.documentElement.scrollTop;
      document.body.style.position = 'fixed';
      document.body.style.top = '-' + scrollY + 'px';
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
      document.body.setAttribute('data-scroll-lock', scrollY);
    }
  }

  function menuClose(returnFocus) {
    menuList.removeClass("is-open");
    if (docsSidebar.length) {
      docsSidebar.removeClass("is-open");
      docsSidebar.off('keydown.drawerTrap');
      menuOpenIcon.attr("aria-expanded", "false");
      // 解除 body scroll lock
      var lockedY = document.body.getAttribute('data-scroll-lock');
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      document.body.removeAttribute('data-scroll-lock');
      if (lockedY !== null) {
        window.scrollTo(0, parseInt(lockedY, 10));
      }
      // 焦点回汉堡
      if (returnFocus !== false && menuOpenIcon.length) {
        menuOpenIcon[0].focus();
      }
    }
    headerOverlay.removeClass("is-visible");
  }

  // Esc 关闭抽屉（抽屉打开时）
  $(document).on('keydown', function(e) {
    if (e.key === 'Escape' || e.keyCode === 27) {
      if (docsSidebar.length && docsSidebar.hasClass('is-open')) {
        menuClose();
      }
      if (searchBox.hasClass('is-visible')) {
        searchClose();
      }
    }
  });

  // resize > 768 自动关抽屉
  var resizeTimer;
  $(window).on('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      if (docsSidebar.length && docsSidebar.hasClass('is-open') && window.innerWidth > 768) {
        menuClose();
      }
    }, 150);
  });

  function searchOpen() {
    // Phase 2 §8.3：打开搜索前先关抽屉，避免双层遮罩焦点混乱
    if (docsSidebar.length && docsSidebar.hasClass('is-open')) {
      menuClose(false);
    }
    searchBox.addClass("is-visible");
    searchBox.find('.search__text').focus();
  }

  function searchClose() {
    searchBox.removeClass("is-visible");
  }

  /* =======================
  // Responsive Videos
  ======================= */
  $(".post__content, .page__content").fitVids({
    customSelector: ['iframe[src*="ted.com"]']
  });

  /* =======================
  // Zoom Image
  ======================= */
  $(".page img, .post img").attr("data-action", "zoom");
  $(".page a img, .post a img").removeAttr("data-action", "zoom");

  /* =======================
  // Instagram Feed
  ======================= */
  // userId and accessToken from Matthew Elsom (https://codepen.io/matthewelsom/pen/zrrrLN) for example, for which he thanks a lot!
  var instagramFeed = new Instafeed({
    get: 'user',
    limit: 6,
    resolution: 'standard_resolution',
    userId: '8987997106',
    accessToken: '8987997106.924f677.8555ecbd52584f41b9b22ec1a16dafb9',
    template:
      '<li class="instagram-item"><a href="{{link}}" aria-label="{{caption}}" target="_blank"><img src="{{image}}" alt="{{caption}}"></a></li>'
  });

  if ($('#instafeed').length) {
    instagramFeed.run();
  }

  /* =======================
  // Scroll Top Button
  ======================= */
  $(".top").click(function() {
    $("html, body")
      .stop()
      .animate({ scrollTop: 0 }, "slow", "swing");
  });
  $(window).scroll(function() {
    if ($(this).scrollTop() > $(window).height()) {
      $(".top").addClass("is-active");
    } else {
      $(".top").removeClass("is-active");
    }
  });


});
