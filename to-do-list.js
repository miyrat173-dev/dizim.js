let waziypalar = [];

function vaziypaQosiw() {
  let text = document.querySelector('#input').value;
  if (text === '') return;

  let waziypa = {
    teksti: text,
    orinlandima: false
  };

  waziypalar.push(waziypa);
  document.querySelector('#input').value = '';
  vaziypaKorsetiw();
}

function vaziypaKorsetiw() {
  let royxat = document.querySelector('#royxat');
  royxat.innerHTML = '';

  for (let i = 0; i < waziypalar.length; i++) {
    let li = document.createElement('li');
    let span = document.createElement('span');

    span.textContent = waziypalar[i].teksti;

    if (waziypalar[i].orinlandima === true) {
      span.classList.add('done');
    }

    span.addEventListener('click', function() {
      span.classList.toggle('done');

      waziypalar = [];
      let qalganSpanlar = royxat.querySelectorAll('span');
      for (let j = 0; j < qalganSpanlar.length; j++) {
        waziypalar.push({
          teksti: qalganSpanlar[j].textContent,
          orinlandima: qalganSpanlar[j].classList.contains('done')
        });
      }
      dizimdiSaqlaw();
    });

    let delBtn = document.createElement('button');
    delBtn.textContent = 'Oshir';

    delBtn.addEventListener('click', function() {
      waziypalar.splice(i, 1);
      dizimdiSaqlaw();
      vaziypaKorsetiw();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    royxat.appendChild(li);
  }
}

document.querySelector('#clearDoneBtn').addEventListener('click', function() {
  waziypalar = waziypalar.filter(function(w) {
    return w.orinlandima === false;
  });
  dizimdiSaqlaw();
  vaziypaKorsetiw();
});

function dizimdiSaqlaw() {
  localStorage.setItem('waziypalar', JSON.stringify(waziypalar));
}