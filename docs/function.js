/******/ (function() { // webpackBootstrap
var __webpack_exports__ = {};
/*!*************************!*\
  !*** ./src/function.ts ***!
  \*************************/
document.querySelectorAll('.update-detail-cell').forEach(function (cell) {
  var detail = cell.querySelector('.update-detail');
  var content = cell.querySelector('.update-detail-content');
  var button = cell.querySelector('.update-detail-toggle');
  if (!detail || !content || !button) return;
  var maxHeight = 200;
  var checkHeight = function checkHeight() {
    var hasOverflow = content.scrollHeight > maxHeight;
    cell.classList.toggle('has-overflow', hasOverflow);
    if (!hasOverflow) {
      detail.classList.remove('collapsed');
      button.classList.add('collapsed');
    } else if (button.classList.contains('collapsed')) {
      detail.classList.add('collapsed');
    }
  };
  button.addEventListener('click', function () {
    var isCollapsed = detail.classList.toggle('collapsed');
    detail.style.maxHeight = isCollapsed ? '100px' : "".concat(content.scrollHeight, "px");
    button.classList.toggle('collapsed', isCollapsed);
  });
  var observer = new ResizeObserver(checkHeight);
  observer.observe(content);
  checkHeight();
  requestAnimationFrame(function () {
    detail.classList.add('transition-ready');
  });
});
/******/ })()
;
//# sourceMappingURL=function.js.map