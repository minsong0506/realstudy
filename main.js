$(document).ready(function () {
  $('.left-title-inner').on('click', function () {
    var $title = $(this).closest('.common-title');

    // $title 뒤에 나오는 첫 번째 '형제 요소'를 찾음 (<hr>을 넘어선 진짜 다음 요소)
    var $nextSibling = $title.nextAll('.common-title, .contents').first();

    // 1. 만약 다음 요소가 또 제목(.common-title)이라면?
    //    -> '3. 속성'처럼 하위 목차만 있는 상위 제목이므로 아무 작업도 하지 않고 종료!
    if ($nextSibling.hasClass('common-title')) {
      return;
    }

    // 2. 다음 요소가 컨텐츠(.contents)라면 토글 수행!
    if ($nextSibling.hasClass('contents')) {
      $nextSibling.toggleClass('close');
      $title.toggleClass('dimmed');
      $(this).find('i').toggleClass('rotate');
    }
  });


  // 원신 플레이어블 캐릭터 내용 접고 열기
  $('.char-wonso').on('click', function () {
    $('.char-01').toggleClass('open');
  });
  $('.char-weapon').on('click', function () {
    $('.char-02').toggleClass('open');
  });
  $('.char-local').on('click', function () {
    $('.char-03').toggleClass('open');
  });

  // 목차 접고열기
  $('.list-down').on('click', function () {
    $('.all-list ol').toggleClass('close');
  });
  $('.list-down').on('click', function () {
    $('.list-down i').toggleClass('rotate-ani');
  });

  // 공식 미디어 다른언어 접고 열기
  $('.video-official .other-lang').on('click', function () {

    $(this).siblings('.more-lang').toggleClass('open');
  });

  // 레벨별 소재 일람 접고열기
  $('.bring-more').on('click', function () {
    var $table = $(this).closest('table');

    // 1. thead 안의 두 번째 tr (돌파 레벨 / 캐릭터 육성 소재 / 모라 헤더)
    $table.find('thead tr').eq(1).toggleClass('open');

    // 2. tbody (실제 데이터 내용들)
    $table.find('tbody').toggleClass('open');
  });

  // 원신 플레이어블 캐릭터 내용 접고 열기
  $('.char-cook').on('click', function () {
    $('.char-cook-desc').toggleClass('open');
  });
  // 원신 플레이어블 캐릭터 내용 접고 열기
  $('.char-story').on('click', function () {
    $('.char-story-desc').toggleClass('open');
  });


});


// ---------- 섹션 펼치기/접기 ----------
document.querySelectorAll('.section-head').forEach(function (head) {
  head.addEventListener('click', function (e) {
    var id = head.getAttribute('data-target');
    var section = document.getElementById(id);
    section.classList.toggle('collapsed');
  });
});

// ---------- 속세의 주전자 열고 닫기 ----------
document.querySelectorAll('.toggle-row').forEach(function (row) {
  row.addEventListener('click', function () {
    var target = document.getElementById(row.getAttribute('data-toggle'));
    var isOpen = target.classList.toggle('open');
    row.classList.toggle('open', isOpen);
  });
});
// 스토리 열고 닫기
document.querySelectorAll('.toggle-row.story').forEach(function (row) {
  row.addEventListener('click', function () {
    var target = document.getElementById(row.getAttribute('data-story'));
    var isOpen = target.classList.toggle('open');
    row.classList.toggle('open', isOpen);
  });
});

// ---------- 스토리 링크 클릭(예시: 알림) ----------
document.querySelectorAll('.story-link-row td').forEach(function (cell) {
  cell.addEventListener('click', function () {
    alert(cell.textContent.trim() + ' 문서로 이동합니다. (예시 동작)');
  });
});

// ---------- 생일 편지 토글 ----------

var bBtn = document.getElementById('birthday-toggle-btn');
if (bBtn) {
  bBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    document.getElementById('birthday-body').classList.toggle('open');
  });
}



/* ===== 2. 각주 번호에 id 부여 (각주 → 본문 되돌아가기용) ===== */
var seen = {};
document.querySelectorAll('.fn-ref').forEach(function (ref) {
  var n = ref.getAttribute('data-fn');
  if (!seen[n]) { seen[n] = true; ref.id = 'ref-' + n; }
});

/* ===== 3. 각주 모달 ===== */
var overlay = document.getElementById('fnModal');
var bodyEl = document.getElementById('fnModalBody');
var closeBtn = document.getElementById('fnModalClose');
var lastFocus = null;

function openModal(num, trigger) {
  var src = document.querySelector('#fn-' + num + ' .fn-text');
  if (!src) return;
  lastFocus = trigger || null;
  bodyEl.innerHTML = '';
  var numEl = document.createElement('span');
  numEl.className = 'num';
  numEl.textContent = '[' + num + ']';
  bodyEl.appendChild(numEl);
  bodyEl.appendChild(document.createTextNode(src.textContent));
  overlay.hidden = false;
  document.body.classList.add('modal-open');
  closeBtn.focus();
}

function closeModal() {
  if (overlay.hidden) return;
  overlay.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

/* ===== 4. 클릭 처리 (이벤트 위임) ===== */
document.addEventListener('click', function (e) {
  var ref = e.target.closest('.fn-ref');
  if (ref) {                                   // 각주 번호 → 모달
    e.preventDefault();
    openModal(ref.getAttribute('data-fn'), ref);
    return;
  }
  var sec = e.target.closest('a[data-sec]');
  if (sec) {                                   // 목차 항목 → 해당 제목
    e.preventDefault();
    scrollToEl(document.getElementById(sec.getAttribute('data-sec')));
    return;
  }
  if (e.target.closest('a[data-toc]')) {       // 제목 번호 → 목차
    e.preventDefault();
    scrollToEl(document.getElementById('toc'));
    return;
  }
  var back = e.target.closest('.fn-back');
  if (back) {                                  // 각주 목록 번호 → 본문 위치
    e.preventDefault();
    scrollToEl(document.querySelector(back.getAttribute('href')));
  }
});
