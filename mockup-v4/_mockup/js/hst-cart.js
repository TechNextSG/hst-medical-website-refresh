/* HST Medical design mockup v4 - cart stand-in. MOCKUP ONLY, not part of the client package.
   On hstmedical.com WP EasyCart does all of this on the server. Here the mockup has no server, so this script
   keeps a pretend cart in the browser (localStorage) and draws it with WP EasyCart 6.0.9's own markup
   (the cart page, the header cart icon, the "added" state on the product cards), so the v4 CSS styles it
   exactly as it will style the real store. Checkout stays switched off. */
(function () {
  'use strict';
  var KEY = 'hstMockupCartV4';
  var BASE = '/hst-medical-website-refresh/mockup-v4';
  var CART = BASE + '/cart/';
  var STORE = BASE + '/store/';
  var EC_CSS = 'https://cdn.staticdelivr.com/wp/plugins/wp-easycart/tags/6.0.9/design/theme/base-responsive-v3/ec-store.css';
  var OFF = 'Design mockup: checkout is switched off here. On hstmedical.com it works as today.';

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} paintMini(); }
  function num(t) { return parseFloat(String(t || '').replace(/[^0-9.]/g, '')) || 0; }
  function money(n) { return 'SGD $' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]; }); }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function count(c) { return c.reduce(function (a, i) { return a + i.qty; }, 0); }
  function subtotal(c) { return c.reduce(function (a, i) { return a + i.qty * i.price; }, 0); }
  function local(u) { // keep links inside the mockup
    if (!u) return STORE;
    u = String(u).replace(/^https?:\/\/(www\.)?hstmedical\.com/, BASE);
    return u;
  }

  function add(item) {
    var c = load(), k = item.model + '|' + (item.opt || ''), hit = null;
    c.forEach(function (i) { if (i.model + '|' + (i.opt || '') === k) hit = i; });
    if (hit) hit.qty += item.qty; else c.push(item);
    save(c);
  }

  /* ---- header cart icon: WP EasyCart's own menu cart markup (ec_ajax_get_dynamic_cart_menu) ---- */
  function paintMini() {
    var c = load(), n = count(c);
    var html = '<a href="' + CART + '"><span class="dashicons dashicons-cart" style="vertical-align:middle; margin-top:-5px; margin-right:5px; font-family:dashicons;"></span>  ( <span class="ec_menu_cart_text"><span class="ec_cart_items_total">' + n + '</span> ' + (n === 1 ? 'Item' : 'Items') + ' <span class="ec_cart_price_total">' + (n ? money(subtotal(c)) : '') + '</span></span> )</a>';
    document.querySelectorAll('li.ec_menu_mini_cart').forEach(function (li) { li.innerHTML = html; });
  }

  /* ---- add to cart from a product list (store, categories, home shelf) ---- */
  function fromCard(a) {
    var li = a.closest('.ec_product_li') || a.closest('li');
    var m = /model_number=([^&]+)/.exec(a.getAttribute('href') || '');
    if (!li || !m) return null;
    var titleA = li.querySelector('.ec_product_title_type1 a, .ec_product_title a');
    var priceEl = li.querySelector('.ec_product_sale_price, .ec_price_type1, .ec_price');
    var img = li.querySelector('img');
    return { model: m[1], title: txt(titleA), price: num(txt(priceEl)), img: img ? (img.currentSrc || img.src) : '', url: titleA ? titleA.getAttribute('href') : STORE, qty: 1, opt: '' };
  }
  function showAdded(a, model) {
    var pid = (a.id || '').replace(/^ec_add_to_cart_(type6_)?/, '');
    [document.getElementById('ec_added_to_cart_' + pid), document.getElementById('ec_added_to_cart_type6_' + pid)].forEach(function (b) {
      if (b) { b.style.display = 'inline-block'; }
    });
    ['ec_add_to_cart_' + pid, 'ec_add_to_cart_type6_' + pid].forEach(function (id) { var x = document.getElementById(id); if (x) x.style.display = 'none'; });
    var note = document.getElementById('ec_product_added_' + model);
    if (note) {
      note.style.transition = 'opacity .6s'; note.style.opacity = '1'; note.style.display = 'block';
      setTimeout(function () { note.style.opacity = '0'; setTimeout(function () { note.style.display = 'none'; note.style.opacity = ''; }, 650); }, 2500);
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="ec_action=addtocart"]');
    if (!a) return;
    var item = fromCard(a);
    if (!item) return;
    e.preventDefault(); e.stopPropagation(); // the store's own script would call the server, which the mockup does not have
    add(item); showAdded(a, item.model);
  }, true);

  /* ---- the product page's quantity - and + (WP EasyCart's own script does this on the live site) ---- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ec_details_quantity .ec_minus, .ec_details_quantity .ec_plus');
    if (!b) return;
    var q = b.parentNode.querySelector('input.ec_quantity');
    if (!q) return;
    e.preventDefault(); e.stopPropagation();
    q.value = Math.max(1, (parseInt(q.value, 10) || 1) + (b.classList.contains('ec_plus') ? 1 : -1));
  }, true);

  /* ---- add to cart on a product page: the real form posts to /cart/, which then shows the cart ---- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ec_details_add_to_cart input[type="submit"], .ec_details_add_to_cart button');
    if (!b) return;
    var f = b.closest('form.ec_add_to_cart_form');
    if (!f) return;
    e.preventDefault(); e.stopPropagation();
    var qtyEl = f.querySelector('input.ec_quantity');
    var final = f.querySelector('[id^="ec_final_price_"]');
    var priceEl = f.querySelector('.ec_details_price .ec_product_sale_price, .ec_details_price .ec_product_price');
    var img = document.querySelector('.ec_details_main_image img');
    var opts = [];
    f.querySelectorAll('select').forEach(function (s) {
      if (!s.value || s.value === '0' || !s.options[s.selectedIndex]) return;
      var row = s.closest('.ec_details_option_row, .ec_details_option_data, div');
      var label = row ? txt(row.querySelector('.ec_details_option_label')).replace(/[:*\s]+$/, '') : '';
      opts.push((label ? label + ': ' : '') + txt(s.options[s.selectedIndex]).replace(/\s*\(.*\)\s*$/, ''));
    });
    add({
      model: txt(f.querySelector('[class*="ec_details_model_number_sku"]')) || ('p' + (f.querySelector('[name="product_id"]') || {}).value),
      title: txt(f.querySelector('.ec_details_title')),
      price: num(txt(final)) || num(txt(priceEl)),
      img: img ? (img.currentSrc || img.src) : '',
      url: location.pathname,
      qty: Math.max(1, parseInt(qtyEl && qtyEl.value, 10) || 1),
      opt: opts.join(' · ')
    });
    location.href = CART;
  }, true);

  /* ---- the cart page: WP EasyCart 6.0.9's classic cart (ec_cart_modern) ---- */
  var FIT = { bands: [[1140, 'desktop'], [990, 'laptop'], [768, 'tablet_wide'], [481, 'tablet'], [0, 'smartphone']], edges: [989, 767, 699, 600, 599, 489, 480, 479] };
  function fitNames(x) {
    var t = ['smartphone'];
    for (var i = 0; i < FIT.bands.length; i++) { if (x >= FIT.bands[i][0]) { t = [FIT.bands[i][1]]; break; } }
    FIT.edges.forEach(function (e) { if (e >= x) t.push('w' + e); });
    return t.join(' ');
  }
  function fit() {
    document.querySelectorAll('.ec_cart_page').forEach(function (el) {
      var x = Math.round(el.getBoundingClientRect().width);
      if (x) el.setAttribute('data-wpec-fit', fitNames(x));
    });
  }

  function row(i, n) {
    var line = money(i.price * i.qty);
    return '' +
      '<div class="ec_cart_table_row ec_cart_line_compact' + (i.opt ? '' : ' ec_cart_line_single') + '" id="ec_cartitem_row_' + n + '" data-mock="' + n + '">' +
        '<div class="ec_cart_table_column_details ec_cart_table_details">' +
          '<div class="ec_cart_table_image"><img src="' + esc(i.img) + '" alt="' + esc(i.title) + '"></div>' +
          '<div class="ec_cart_table_details_content" id="ec_cartitem_details_' + n + '">' +
            '<div class="ec_cart_table_total ec_cart_table_mobile_total" id="ec_cartitem_total_mobile_' + n + '">' + line + '</div>' +
            '<a href="' + esc(local(i.url)) + '" class="ec_cartitem_title">' + esc(i.title) + '</a>' +
            '<div class="ec_cart_table_mobile_price" id="ec_cartitem_price_mobile_' + n + '" data-wpec-each="each">' + money(i.price) + '</div>' +
            (i.opt ? '<dl class="ec_cart_line_options"><dt>' + esc(i.opt) + '</dt></dl>' : '') +
          '</div>' +
        '</div>' +
        '<div class="ec_cart_table_column_price ec_cart_table_price" id="ec_cartitem_price_' + n + '">' + money(i.price) + '</div>' +
        '<div class="ec_cart_table_column_quantity ec_cart_table_quantity">' +
          '<div class="ec_cart_table_qty">' +
            '<button type="button" class="ec_cart_table_qty_step ec_cart_table_qty_minus" data-step="-1" aria-label="Decrease quantity">&minus;</button>' +
            '<input type="number" value="' + i.qty + '" id="ec_quantity_' + n + '" autocomplete="off" step="1" min="1" max="10000000" class="ec_quantity ec_table_quantity_box" aria-label="Quantity">' +
            '<button type="button" class="ec_cart_table_qty_step ec_cart_table_qty_plus" data-step="1" aria-label="Increase quantity">+</button>' +
          '</div>' +
          '<div class="ec_cartitem_delete" id="ec_cartitem_delete_' + n + '" role="button" tabindex="0">Remove</div>' +
        '</div>' +
        '<div class="ec_cart_table_column_total ec_cart_table_total" id="ec_cartitem_total_' + n + '">' + line + '</div>' +
      '</div>';
  }
  function tool(key, toggle, header, label, id, placeholder, btn, btnText) {
    return '<div class="ec_cart_modern_tool ec_cart_modern_tool_' + key + '">' +
      '<button type="button" class="ec_cart_modern_tool_toggle" aria-expanded="false" aria-controls="ec_cart_modern_tool_' + key + '_body"><span>' + toggle + '</span></button>' +
      '<div class="ec_cart_modern_tool_body" id="ec_cart_modern_tool_' + key + '_body">' +
        '<div class="ec_cart_header ec_cart_' + key + '_part">' + (label ? '<label for="' + id + '">' + header + '</label>' : header) + '</div>' +
        '<div class="ec_cart_error_message ec_cart_' + key + '_part"></div>' +
        '<div class="ec_cart_success_message ec_cart_' + key + '_part"></div>' +
        (key === 'estimate' ? '<div class="ec_cart_input_row ec_cart_estimate_part"><select id="ec_estimate_country" class="no_wrap" aria-label="Country"><option value="0">Select One</option><option value="SG" selected>Singapore</option></select></div>' : '') +
        '<div class="ec_cart_input_row ec_cart_input_button_row ec_cart_' + key + '_part">' +
          '<div class="ec_cart_input_column"><input type="text" id="' + id + '" value="" placeholder="' + placeholder + '"' + (label ? '' : ' aria-label="' + placeholder + '"') + '></div>' +
          '<div class="ec_cart_button_column"><div class="ec_cart_button" id="' + btn + '" role="button" tabindex="0" data-mock-apply="1">' + btnText + '</div></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
  function cartHTML(c) {
    if (!c.length) {
      return '<div class="ec_cart_page"><div class="ec_cart_empty">There are no items in your cart.</div>' +
        '<div class="ec_cart_empty_button_row"><a href="' + STORE + '" class="ec_cart_empty_button">RETURN TO STORE</a></div></div>';
    }
    var n = count(c), sub = subtotal(c), total = sub; // as hstmedical.com's cart: subtotal, GST, grand total (shipping at checkout)
    return '<section class="ec_cart_page ec_cart_page_modern">' +
      '<div class="ec_cart_breadcrumbs ec_cart_breadcrumbs_cart">' +
        '<div class="ec_cart_breadcrumb">SHOPPING CART</div><div class="ec_cart_breadcrumb_divider"></div>' +
        '<div class="ec_cart_breadcrumb ec_inactive">CHECKOUT DETAILS</div><div class="ec_cart_breadcrumb_divider"></div>' +
        '<div class="ec_cart_breadcrumb ec_inactive">SUBMIT PAYMENT</div>' +
        '<div class="ec_cart_breadcrumb_count">' + n + (n === 1 ? ' item' : ' items') + '</div>' +
      '</div>' +
      '<div class="ec_cart_modern">' +
        '<div class="ec_cart_table_subtotal_row ec_cart_modern_bottom" data-wpec-one-column="tablet_wide tablet smartphone">' +
          '<div class="ec_cart_modern_main">' +
            '<div class="ec_cart_table ec_cart_table_compact">' +
              '<div class="ec_cart_table_headers">' +
                '<div class="ec_cart_table_header_name ec_cart_table_details">Product</div>' +
                '<div class="ec_cart_table_header_price ec_cart_table_price">Price</div>' +
                '<div class="ec_cart_table_header_quantity ec_cart_table_quantity">Quantity</div>' +
                '<div class="ec_cart_table_header_total ec_cart_table_total">Total</div>' +
              '</div>' +
              '<div class="ec_cart_table_body">' + c.map(row).join('') + '</div>' +
            '</div>' +
            '<div class="ec_cart_modern_tools">' +
              // as hstmedical.com: coupon and gift card, no shipping estimate
              tool('coupon', 'Add a coupon code', 'Coupon', true, 'ec_coupon_code', 'Enter Coupon Code', 'ec_apply_coupon', 'APPLY COUPON') +
              tool('giftcard', 'Use a gift card', 'Gift Card', true, 'ec_gift_card', 'Enter Gift Card', 'ec_apply_gift_card', 'APPLY') +
            '</div>' +
          '</div>' +
          '<div class="ec_cart_table_subtotal ec_cart_modern_summary" id="ec_cart_totals">' +
            '<p class="ec_cart_header ec_top ec_cart_modern_summary_title" role="heading" aria-level="2">Cart Totals</p>' +
            '<div class="ec_cart_modern_summary_lines">' +
              '<div class="ec_cart_price_row ec_cart_price_row_subtotal"><div class="ec_cart_price_row_label">Cart Subtotal</div><div class="ec_cart_price_row_total" id="ec_cart_subtotal">' + money(sub) + '</div></div>' +
              '<div class="ec_cart_price_row ec_cart_price_row_tax_total"><div class="ec_cart_price_row_label">GST</div><div class="ec_cart_price_row_total" id="ec_cart_tax">' + money(0) + '</div></div>' +
              '<div class="ec_cart_price_row ec_cart_price_row_discount_total ec_no_discount"><div class="ec_cart_price_row_label">Discounts</div><div class="ec_cart_price_row_total" id="ec_cart_discount">' + money(0) + '</div></div>' +
              '<div class="ec_cart_price_row ec_order_total"><div class="ec_cart_price_row_label">Grand Total</div><div class="ec_cart_price_row_total" id="ec_cart_total">' + money(total) + '</div></div>' +
            '</div>' +
            '<div class="ec_cart_table_checkout_button_row"><a class="ec_cart_table_checkout_button ec_cart_button_checkout" href="' + CART + '?ec_page=checkout_info" data-mock-checkout="1">Checkout</a></div>' +
            // the express strip, as hstmedical.com shows it (WP EasyCart's terms box and the Stripe Google Pay button)
            '<div class="ec_cart_modern_express">' +
              '<div class="ec_cart_modern_express_or"><span>or pay with</span></div>' +
              '<div class="wpec-express-needs" data-wpec-express-place="cart"><div class="ec_cart_input_row ec_agreement_section wpec-express-needs-terms">' +
                '<label class="ec_cart_check_label ec_agree_box" for="ec_express_needs_1_terms"><input type="checkbox" class="wpec-express-terms" id="ec_express_needs_1_terms" value="1"> <span class="ec_cart_check_text">I agree to the terms and conditions of this site.</span></label>' +
              '</div></div>' +
              '<div class="ec_cart_express_button_container ec_cart_express_button_container_single" style="--wpec-express-height:48px">' +
                '<div class="hst-mock-gpay" role="button" tabindex="0" data-mock-checkout="1" aria-label="Google Pay">' +
                  '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z"/></svg>' +
                  '<span>Pay</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="ec_cart_table_shopping_button"><a class="ec_cart_table_continue_shopping" href="' + STORE + '">Continue Shopping</a></div>' +
          '</div>' +
          '<div class="ec_cart_modern_bar" id="ec_cart_modern_bar" hidden>' +
            '<div class="ec_cart_modern_bar_total"><span class="ec_cart_modern_bar_label">Grand Total</span><span class="ec_cart_modern_bar_amount">' + money(total) + '</span></div>' +
            '<a class="ec_cart_modern_bar_button" href="' + CART + '?ec_page=checkout_info" data-mock-checkout="1">Checkout</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  var holder, bar = { io: null, btn: true, cart: false };
  function paintBar() {
    var b = document.getElementById('ec_cart_modern_bar');
    if (!b) return;
    var phone = matchMedia('(max-width: 767px)').matches;
    var a = document.activeElement, typing = a && holder && holder.contains(a) && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName);
    var shown = phone && !bar.btn && bar.cart && !typing;
    if (b.hidden === shown) { b.hidden = !shown; document.documentElement.classList.toggle('ec_cart_modern_bar_on', shown); }
  }
  function render() {
    if (!holder) return;
    holder.innerHTML = cartHTML(load());
    holder.style.minHeight = '';
    fit();
    if (bar.io) bar.io.disconnect();
    var btn = holder.querySelector('.ec_cart_modern_summary .ec_cart_table_checkout_button'), page = holder.querySelector('.ec_cart_page');
    bar.btn = true; bar.cart = false;
    if (btn && page && window.IntersectionObserver) {
      bar.io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.target === btn) bar.btn = en.isIntersecting; else bar.cart = en.isIntersecting; });
        paintBar();
      });
      bar.io.observe(btn); bar.io.observe(page);
    }
  }
  function setQty(n, q) {
    var c = load();
    if (!c[n]) return;
    c[n].qty = Math.max(1, Math.min(9999, q || 1));
    save(c); render();
  }
  function startCart() {
    holder = document.getElementById('wpeasycart_cart_holder');
    if (!holder) return;
    // the cart's own WP EasyCart 6.0.9 stylesheet (the live store's version), placed before the v4 CSS so v4 still wins
    if (!document.querySelector('link[data-mock-ec]')) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = EC_CSS; l.setAttribute('data-mock-ec', '1');
      var v4 = document.getElementById('wp-custom-css');
      if (v4) v4.parentNode.insertBefore(l, v4); else document.head.appendChild(l);
    }
    render();
    holder.addEventListener('click', function (e) {
      var t = e.target, r = t.closest('[data-mock]');
      if (t.closest('.ec_cart_table_qty_step') && r) {
        var inp = r.querySelector('input.ec_quantity');
        setQty(+r.getAttribute('data-mock'), (parseInt(inp.value, 10) || 1) + (+t.closest('.ec_cart_table_qty_step').getAttribute('data-step')));
      } else if (t.closest('.ec_cartitem_delete') && r) {
        var c = load(); c.splice(+r.getAttribute('data-mock'), 1); save(c); render();
      } else if (t.closest('.ec_cart_modern_tool_toggle')) {
        var tl = t.closest('.ec_cart_modern_tool'), open = !tl.classList.contains('is-open');
        tl.classList.toggle('is-open', open);
        t.closest('.ec_cart_modern_tool_toggle').setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) { var fld = tl.querySelector('.ec_cart_modern_tool_body input, .ec_cart_modern_tool_body select'); if (fld) fld.focus(); }
      } else if (t.closest('[data-mock-apply]')) {
        var msg = t.closest('.ec_cart_modern_tool_body').querySelector('.ec_cart_error_message');
        msg.textContent = 'Design mockup: codes and shipping are checked by the store on hstmedical.com.';
        msg.style.display = 'block';
      } else if (t.closest('[data-mock-checkout]')) {
        e.preventDefault(); alert(OFF);
      }
    });
    holder.addEventListener('change', function (e) {
      var r = e.target.closest('[data-mock]');
      if (r && e.target.matches('input.ec_quantity')) setQty(+r.getAttribute('data-mock'), parseInt(e.target.value, 10));
    });
    holder.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.ec_cartitem_delete, [data-mock-apply], .hst-mock-gpay')) { e.preventDefault(); e.target.click(); }
    });
    addEventListener('resize', function () { fit(); paintBar(); });
    document.addEventListener('focusin', paintBar); document.addEventListener('focusout', function () { setTimeout(paintBar, 0); });
  }

  /* ---- product search and sort (WP EasyCart does both on the server on hstmedical.com) ----
     The store's "Search products..." box and the bottom dock's search both open the mockup store filtered by the words;
     the sort menu re-orders the list in the browser. The live dock search also finds articles; the mockup has no
     search index, so here it searches products only. */
  window.addEventListener('submit', function (e) {
    var f = e.target, q = f.querySelector && f.querySelector('input[name="ec_search"], input[name="s"]');
    if (!q) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var v = q.value.trim();
    location.href = STORE + (v ? '?ec_search=' + encodeURIComponent(v) : '');
  }, true);

  function cardTitle(li) { return txt(li.querySelector('.ec_product_title_type1, .ec_product_title, h3')); }
  function cardStars(li) { return li.querySelectorAll('.ec_product_star_on, .dashicons-star-filled').length; }
  function sortList(v) {
    var ul = document.querySelector('.ec_product_page_content ul');
    if (!ul) return;
    var lis = [].slice.call(ul.children).filter(function (li) { return li.matches('li.ec_product_li'); });
    lis.forEach(function (li, n) { if (!li.hasAttribute('data-mock-order')) li.setAttribute('data-mock-order', n); });
    var id = function (li) { return parseInt(String(li.id).replace(/\D/g, ''), 10) || 0; };
    var o = function (li) { return +li.getAttribute('data-mock-order'); };
    lis.sort(function (a, b) {
      if (v === '3') return cardTitle(a).localeCompare(cardTitle(b));
      if (v === '5') return id(b) - id(a);
      if (v === '6') return (cardStars(b) - cardStars(a)) || (o(a) - o(b));
      return o(a) - o(b);
    }).forEach(function (li) { ul.appendChild(li); });
  }
  function startStore() {
    var ul = document.querySelector('.ec_product_page_content ul');
    if (!ul) return;
    var p = new URLSearchParams(location.search), sf = p.get('sortfield'), q = (p.get('ec_search') || '').trim();
    document.addEventListener('change', function (e) {
      if (!e.target.matches('select.ec_sort_menu')) return;
      e.stopImmediatePropagation();
      sortList(e.target.value);
      var u = new URL(location.href); u.searchParams.set('sortfield', e.target.value); history.replaceState(null, '', u);
    }, true);
    if (sf) { document.querySelectorAll('select.ec_sort_menu').forEach(function (s) { s.value = sf; }); sortList(sf); }
    if (!q) return;
    document.querySelectorAll('input[name="ec_search"]').forEach(function (i) { i.value = q; });
    var words = q.toLowerCase().split(/\s+/), hits = 0;
    [].forEach.call(ul.querySelectorAll('li.ec_product_li'), function (li) {
      var t = cardTitle(li).toLowerCase(), ok = words.every(function (w) { return t.indexOf(w) > -1; });
      li.style.display = ok ? '' : 'none'; if (ok) hits++;
    });
    var bar = document.createElement('div');
    bar.className = 'ec_product_page_search_results';
    bar.setAttribute('role', 'status');
    bar.style.cssText = 'margin:0 0 18px;padding:0 0 12px;border-bottom:1px solid var(--hst-line,#ddd);font-size:15px';
    bar.innerHTML = (hits ? '<strong>' + hits + '</strong> product' + (hits === 1 ? '' : 's') + ' for &ldquo;' + esc(q) + '&rdquo;'
      : 'No products match &ldquo;' + esc(q) + '&rdquo;.') + ' &nbsp;<a href="' + STORE + '">Show all products</a>';
    ul.parentNode.insertBefore(bar, ul);
  }

  function go() {
    startStore();
    // the mockup's stand-in Jamie button follows the same rule as HST's DocuChat bubble in the v4 CSS
    var st = document.createElement('style');
    // the mockup's crawled stylesheet bundle loads after WP EasyCart's colour settings; on hstmedical.com the settings win
    st.textContent = '.ec_cart_page .ec_cart_table_details_content a.ec_cartitem_title,.ec_cart_page .ec_cart_breadcrumb:not(.ec_inactive){color:var(--wpec-main-color,#d4006a)!important}' +
      '.hst-mock-gpay{display:flex;align-items:center;justify-content:center;gap:4px;width:100%;height:var(--wpec-express-height,48px);background:#000;color:#fff;font:500 22px/1 Arial,sans-serif;cursor:pointer;border-radius:var(--wpec-express-radius,4px)}.hst-mock-gpay:focus-visible{outline:2px solid #000;outline-offset:2px}' +
      '@media (max-width:782px){html.ec_cart_modern_bar_on .hst-chat-fab{bottom:calc(142px + env(safe-area-inset-bottom,0px))!important}html.ec_cart_modern_bar_on body>div[style*="2147483647"]{bottom:calc(150px + env(safe-area-inset-bottom,0px))!important}}';
    document.head.appendChild(st);
    paintMini(); startCart();
  }
  addEventListener('storage', function (e) { if (e.key === KEY) { paintMini(); render(); } });
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();
