// The x's and o's demo from github.com/atbrew/Javascript-Support-Vector-Machine,
// adapted so that it can sit inside a blog post and shrink to fit a phone.
(function () {
  var root = document.getElementById('svm-demo');
  if (!root) return;
  var canvas = root.querySelector('canvas');
  var ctx = canvas.getContext('2d');
  var trainBtn = root.querySelector('.svm-train');
  var clearBtn = root.querySelector('.svm-clear');
  var statusText = root.querySelector('.svm-status');

  // Train on small numbers measured from the middle of the canvas, not raw pixels
  var SCALE = 100, C = 100, MAX_PASSES = 20000;
  var HINT = 'Click or tap to place at least one x and one o, then press Train.';
  var points = [], model = null;

  function toTraining(x, y) {
    return [(x - canvas.width / 2) / SCALE, (y - canvas.height / 2) / SCALE];
  }
  function toPixels(d) {
    return [d[0] * SCALE + canvas.width / 2, d[1] * SCALE + canvas.height / 2];
  }

  // Two points on the line w.x - b = 0, or null when there is no line
  function boundary() {
    var w = [0, 0], b = model.threshold;
    model.examples.forEach(function (e, i) {
      var y = e.label ? 1 : -1;
      w[0] += model.alpha[i] * y * e.data[0];
      w[1] += model.alpha[i] * y * e.data[1];
    });
    if (Math.sqrt(w[0] * w[0] + w[1] * w[1]) < 1e-6) return null;
    var a = toTraining(0, 0), z = toTraining(canvas.width, canvas.height);
    if (Math.abs(w[1]) >= Math.abs(w[0])) {
      return [a[0], z[0]].map(function (x) { return toPixels([x, (b - w[0] * x) / w[1]]); });
    }
    return [a[1], z[1]].map(function (y) { return toPixels([(b - w[1] * y) / w[0], y]); });
  }

  function mark(p) {
    ctx.beginPath();
    ctx.lineWidth = 4;
    if (p.positive) {
      ctx.strokeStyle = '#1f5fbf';
      ctx.moveTo(p.x - 8, p.y - 8); ctx.lineTo(p.x + 8, p.y + 8);
      ctx.moveTo(p.x + 8, p.y - 8); ctx.lineTo(p.x - 8, p.y + 8);
    } else {
      ctx.strokeStyle = '#c43d1c';
      ctx.arc(p.x, p.y, 9, 0, 2 * Math.PI);
    }
    ctx.stroke();
  }

  function redraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var line = model && boundary();
    if (line) {
      ctx.beginPath();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#222';
      ctx.moveTo(line[0][0], line[0][1]); ctx.lineTo(line[1][0], line[1][1]);
      ctx.stroke();
    }
    points.forEach(mark);
    if (model) {
      model.examples.forEach(function (e, i) {
        if (model.alpha[i] <= 0) return;
        var p = toPixels(e.data);
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#2b8a3e';
        ctx.arc(p[0], p[1], 18, 0, 2 * Math.PI);
        ctx.stroke();
      });
    }
    return line;
  }

  canvas.addEventListener('click', function (e) {
    var r = canvas.getBoundingClientRect();
    points.push({
      x: (e.clientX - r.left - canvas.clientLeft) * canvas.width / canvas.clientWidth,
      y: (e.clientY - r.top - canvas.clientTop) * canvas.height / canvas.clientHeight,
      positive: root.querySelector('input:checked').value === 'x'
    });
    model = null; // the old line no longer describes these points
    var xs = points.filter(function (p) { return p.positive; }).length;
    trainBtn.disabled = xs === 0 || xs === points.length;
    statusText.textContent = trainBtn.disabled ? HINT : 'Ready to train.';
    redraw();
  });

  trainBtn.addEventListener('click', function () {
    var data = points.map(function (p) { return new JSMineSimpleData(toTraining(p.x, p.y), p.positive); });
    model = new JSSMOTrainer(C, MAX_PASSES).train(data, jsmine_simple_label, jsmine_linear_kernel);
    if (!redraw()) {
      statusText.textContent = 'No straight line helps to separate these points.';
    } else if (!model.converged) {
      statusText.textContent = 'Training stopped before it finished, so this line may not be the best one.';
    } else {
      statusText.textContent = 'Done. The points circled in green are the ones holding the line in place.';
    }
  });

  clearBtn.addEventListener('click', function () {
    points = [];
    model = null;
    trainBtn.disabled = true;
    statusText.textContent = HINT;
    redraw();
  });
})();
