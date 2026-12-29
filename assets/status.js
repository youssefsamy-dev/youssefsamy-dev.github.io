/* ===================================================================
   مؤشر «الحالة الآن» — فاضي / متوازن / مزدحم
   -------------------------------------------------------------------
   بيانات تجريبية ثابتة (placeholder). مفيش أي مصدر حقيقي ورا الأرقام دي،
   وده مكتوب على الصفحة نفسها في وسم صغير («تجريبي»).

   مكان التعديل الوحيد: الكائن STATUS تحت. لما يبقى فيه مصدر حقيقي
   (API أو webhook)، اللي بيتغير هو دالة read() بس — والباقي زي ما هو.

   المكوّن واحد لكل الصفحات: نفس الكلاسات ونفس الـmarkup، والفرق الوحيد
   هو data-status-page على الحاوية. الحالة بتتكتب كنص جنب النقطة
   (فاضي/متوازن/مزدحم) عشان ميعتمدش على اللون لوحده.
   =================================================================== */
(function () {
  'use strict';

  /* ← التعديل هنا بس: صفحة → حالة */
  var STATUS = { walm: 'mid', towngym: 'busy', dentpro: 'quiet' };
  var LABEL = { quiet: 'فاضي', mid: 'متوازن', busy: 'مزدحم' };
  var FALLBACK = 'quiet';

  function read(page) {
    var s = STATUS[page];
    return LABEL[s] ? s : FALLBACK;
  }

  var slots = document.querySelectorAll('[data-status-page]');
  var i;

  for (i = 0; i < slots.length; i++) {
    var page = slots[i].getAttribute('data-status-page');
    var state = read(page);

    slots[i].setAttribute('data-state', state);

    var pill = document.createElement('span');
    pill.className = 'live-pill';

    var dot = document.createElement('span');
    dot.className = 'live-dot';
    dot.setAttribute('aria-hidden', 'true');

    var txt = document.createElement('span');
    txt.className = 'live-txt';
    txt.appendChild(document.createTextNode('الحالة الآن: '));
    var strong = document.createElement('b');
    strong.textContent = LABEL[state];
    txt.appendChild(strong);

    pill.appendChild(dot);
    pill.appendChild(txt);

    var note = document.createElement('span');
    note.className = 'live-note';
    note.textContent = 'تجريبي';

    slots[i].appendChild(pill);
    slots[i].appendChild(note);
  }
})();
