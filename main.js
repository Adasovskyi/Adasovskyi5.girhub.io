document.addEventListener('DOMContentLoaded', () => {

  // Завдання 1
  const boxX = document.querySelector('.box-x');
  const boxY = document.querySelector('.box-y');
  if (boxX && boxY) {
    const tempContent = boxX.innerHTML;
    boxX.innerHTML = boxY.innerHTML;
    boxY.innerHTML = tempContent;
  }

  // Завдання 2
  const block3 = document.querySelector('.block3');

  function calculateCircleArea(radius) {
    return Math.PI * Math.pow(radius, 2);
  }
  const circleRadius = 5;
  const areaResult = calculateCircleArea(circleRadius);
  const resultPara = document.createElement('p');
  resultPara.innerHTML = `Area of circle (r=${circleRadius}) is ${areaResult.toFixed(2)}`;
  block3.appendChild(resultPara);

  // Завдання 3
  function setCookie(name, value, days) {
    let expires = "";
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
      expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
  }

  function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) == ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }

  function deleteCookie(name) {
    document.cookie = name + '=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
  }

  const cookieName = 'maxCountResult';
  const savedResult = getCookie(cookieName);

  if (savedResult) {
    setTimeout(() => {
      const deleteData = confirm(`Cookie Data Found: ${savedResult}\n\nClick OK to delete data and restart.\nClick Cancel to keep data.`);
      if (deleteData) {
        deleteCookie(cookieName);
        location.reload();
      } else {
        alert("Data remains in Cookies. Reload page to reset.");
      }
    }, 100);
  } else {
    const formContainer = document.createElement('div');

    const desc = document.createElement('p');
    desc.innerText = "Enter 10 numbers:";
    desc.style.margin = "5px 0";
    formContainer.appendChild(desc);

    for(let i=0; i<10; i++) {
      const inp = document.createElement('input');
      inp.type = 'number';
      inp.className = 'cookie-num-input';
      inp.style.width = '45px';
      inp.style.marginRight = '5px';
      inp.style.marginBottom = '5px';
      inp.value = Math.floor(Math.random() * 100);
      formContainer.appendChild(inp);
    }

    formContainer.appendChild(document.createElement('br'));

    const submitBtn = document.createElement('button');
    submitBtn.innerText = "Calculate";
    submitBtn.className = 'cookie-calc-btn';
    submitBtn.style.marginTop = "10px";

    formContainer.appendChild(submitBtn);
    block3.appendChild(formContainer);
  }

  document.addEventListener('click', (e) => {
    if (e.target && e.target.classList.contains('cookie-calc-btn')) {

      const currentInputs = document.querySelectorAll('.cookie-num-input');

      if (currentInputs.length === 0) return;

      const values = Array.from(currentInputs).map(input => Number(input.value));
      const maxVal = Math.max(...values);
      const count = values.filter(v => v === maxVal).length;
      const msg = `Max value: ${maxVal}. Count: ${count}.`;

      setTimeout(() => {
        alert(msg);
        setCookie(cookieName, msg, 1);
      }, 50);
    }
  });

  // Завдання 4
  const block2 = document.querySelector('.block2');
  const savedColor = localStorage.getItem('block2Color');

  if (savedColor) {
    block2.style.backgroundColor = savedColor;
  }

  const colorInput = document.createElement('input');
  colorInput.type = 'text';
  colorInput.className = 'block2-color-changer'; // Клас-маркер
  colorInput.placeholder = 'Type color (e.g. red) & click out';
  colorInput.style.marginTop = '10px';
  colorInput.style.width = '100%';

  block2.querySelector('nav').appendChild(colorInput);

  document.addEventListener('blur', (e) => {
    if (e.target && e.target.classList.contains('block2-color-changer')) {
      const color = e.target.value;
      if(color) {
        const currentBlock2 = document.querySelector('.block2');
        if (currentBlock2) {
          currentBlock2.style.backgroundColor = color;
          localStorage.setItem('block2Color', color);
        }
      }
    }
  }, true);

  // Завдання 5
  const blocksConfig = [
    { id: 'block1', selector: '.header-block' },
    { id: 'block2', selector: '.block2' },
    { id: 'block3', selector: '.block3' },
    { id: 'block4', selector: '.block4' },
    { id: 'block5', selector: '.block5' },
    { id: 'block6', selector: '.block6' }
  ];

  const originalContent = {};

  function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  blocksConfig.forEach(config => {
    const block = document.querySelector(config.selector);

    if (block) {
      originalContent[config.id] = block.innerHTML;
      const savedContent = localStorage.getItem(config.id);
      if (savedContent) {
        block.innerHTML = savedContent;
        addDeleteButton(block, config.id);
      }

      block.addEventListener('dblclick', function(event) {
        if (document.getElementById(`editor-${config.id}`)) return;

        if (event.target.classList.contains('restore-btn') ||
          event.target.closest(`#editor-${config.id}`)) {
          return;
        }

        createEditor(block, config.id, event.target);
      });
    }
  });

  function createEditor(block, blockId, targetElement) {
    const editorContainer = document.createElement('div');
    editorContainer.id = `editor-${blockId}`;
    editorContainer.style.marginTop = '10px';
    editorContainer.style.padding = '10px';
    editorContainer.style.border = '2px dashed #333';
    editorContainer.style.backgroundColor = '#f9f9f9';

    const textarea = document.createElement('textarea');
    textarea.style.width = '100%';
    textarea.style.minHeight = '100px';

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = block.innerHTML;

    const existingBtn = tempDiv.querySelector('.restore-btn');
    if (existingBtn) {
      existingBtn.remove();
    }

    const existingEditor = tempDiv.querySelector(`#editor-${blockId}`);
    if (existingEditor) {
      existingEditor.remove();
    }

    textarea.value = tempDiv.innerHTML.trim();

    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Зберегти (Save)';
    saveBtn.style.marginTop = '5px';
    saveBtn.style.cursor = 'pointer';

    saveBtn.onclick = function() {
      const newContent = textarea.value;
      localStorage.setItem(blockId, newContent);
      block.innerHTML = newContent;
      block.style.backgroundColor = getRandomColor();
      addDeleteButton(block, blockId);
    };

    editorContainer.appendChild(textarea);
    editorContainer.appendChild(saveBtn);
    targetElement.after(editorContainer);
  }

  function addDeleteButton(block, blockId) {
    const oldBtn = block.querySelector('.restore-btn');
    if (oldBtn) {
      oldBtn.remove();
    }

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Restore';
    delBtn.className = 'restore-btn';
    delBtn.style.display = 'block';
    delBtn.style.marginTop = '10px';
    delBtn.style.backgroundColor = '#ffcccc';
    delBtn.style.border = '1px solid red';
    delBtn.style.cursor = 'pointer';

    delBtn.onclick = function() {
      localStorage.removeItem(blockId);
      if (originalContent[blockId]) {
        block.innerHTML = originalContent[blockId];
      }
      block.style.backgroundColor = '';
    };
    block.appendChild(delBtn);
  }
});