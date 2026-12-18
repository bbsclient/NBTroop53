(function () {
  'use strict';
  var TZ = 'America/Chicago';

  /* ---------- Upcoming events from Google Calendar (home page) ---------- */
  var box = document.getElementById('events');
  if (box) {
    var now = new Date();
    var max = new Date(now.getTime() + 90 * 864e5);
    var url = 'https://www.googleapis.com/calendar/v3/calendars/' +
      encodeURIComponent(box.dataset.calendar) + '/events?key=' + encodeURIComponent(box.dataset.key) +
      '&fields=' + encodeURIComponent('items(summary,start,end,htmlLink,description)') +
      '&timeMin=' + encodeURIComponent(now.toISOString()) +
      '&timeMax=' + encodeURIComponent(max.toISOString()) +
      '&orderBy=startTime&singleEvents=true&maxResults=50';

    var fmt = function (d, opts, tz) {
      return new Intl.DateTimeFormat('en-US', Object.assign({ timeZone: tz || TZ }, opts)).format(d);
    };
    var el = function (tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text) e.textContent = text;
      return e;
    };
    var parseDay = function (s) { // "2026-12-20" -> Date at noon UTC, formatted with tz UTC
      var p = s.split('-').map(Number);
      return new Date(Date.UTC(p[0], p[1] - 1, p[2], 12));
    };

    fetch(url)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        var items = (data.items || []).filter(function (e) {
          return (e.summary || '').trim().toLowerCase() !== 'troop meeting';
        }).slice(0, 6);
        box.textContent = '';
        if (!items.length) {
          box.appendChild(el('p', 'muted', 'No special events on the calendar for the next 90 days.'));
          return;
        }
        var ul = el('ul');
        items.forEach(function (e) {
          var allDay = !!e.start.date;
          var start = allDay ? parseDay(e.start.date) : new Date(e.start.dateTime);
          var tz = allDay ? 'UTC' : TZ;
          var li = el('li');
          var when = el('div', 'when');
          when.appendChild(el('span', '', fmt(start, { month: 'short' }, tz)));
          when.appendChild(el('b', '', fmt(start, { day: 'numeric' }, tz)));
          li.appendChild(when);

          var body = el('div');
          var title = el('div', 'ev-title');
          var a = el('a', '', e.summary || 'Troop event');
          if (e.htmlLink) a.href = e.htmlLink;
          title.appendChild(a);
          body.appendChild(title);

          var meta = fmt(start, { weekday: 'short' }, tz);
          if (allDay) {
            var end = parseDay(e.end.date);
            end.setUTCDate(end.getUTCDate() - 1);
            if (end > start) meta += ' to ' + fmt(end, { weekday: 'short', month: 'short', day: 'numeric' }, 'UTC');
          } else {
            meta += ', ' + fmt(start, { hour: 'numeric', minute: '2-digit' });
          }
          body.appendChild(el('div', 'ev-meta', meta));

          var m = (e.description || '').match(/https?:\/\/[^\s<>"']+/);
          if (m) {
            var rsvp = el('a', '', 'RSVP or details');
            rsvp.href = m[0].replace(/[.,;)]+$/, '');
            var wrap = el('div', 'ev-meta');
            wrap.appendChild(rsvp);
            body.appendChild(wrap);
          }
          li.appendChild(body);
          ul.appendChild(li);
        });
        box.appendChild(ul);
      })
      .catch(function () {
        box.textContent = '';
        box.appendChild(el('p', 'muted', 'Events could not be loaded right now. Please use the full calendar.'));
      });
  }

  /* ---------- Eagle Scout name filter ---------- */
  var filter = document.getElementById('eagle-filter');
  if (filter) {
    var sections = document.querySelectorAll('.decade');
    var none = document.getElementById('eagle-none');
    filter.addEventListener('input', function () {
      var q = filter.value.trim().toLowerCase(), any = false;
      sections.forEach(function (s) {
        var shown = 0;
        s.querySelectorAll('tbody tr').forEach(function (tr) {
          var hit = !q || tr.cells[1].textContent.toLowerCase().indexOf(q) !== -1;
          tr.hidden = !hit;
          if (hit) shown++;
        });
        s.hidden = shown === 0;
        if (shown) any = true;
      });
      none.hidden = any;
    });
  }

  /* ---------- Photo viewer ---------- */
  var dlg = document.getElementById('lb');
  if (dlg && dlg.showModal) {
    var links = Array.prototype.slice.call(document.querySelectorAll('a.ph'));
    var img = dlg.querySelector('img'), cap = dlg.querySelector('figcaption'), cur = 0;
    var show = function (i) {
      cur = (i + links.length) % links.length;
      img.src = links[cur].href;
      img.alt = links[cur].dataset.caption || '';
      cap.textContent = links[cur].dataset.caption || '';
    };
    links.forEach(function (a, i) {
      a.addEventListener('click', function (ev) { ev.preventDefault(); show(i); dlg.showModal(); });
    });
    dlg.querySelector('.lb-x').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
    dlg.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
    dlg.addEventListener('click', function (ev) { if (ev.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft') show(cur - 1);
      if (ev.key === 'ArrowRight') show(cur + 1);
    });
  }
})();
