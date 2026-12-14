console.log('DOM Manipulation Demo Started');
document.addEventListener('DOMContentLoaded', () => {
console.log('DOM fully loaded');

// 1. Find the elements. IDs here must match the IDs in dom.html.
  const mainTitle = document.getElementById('mainTitle');
  const demoText = document.querySelector('#demoText');
  const changeTextBtn = document.querySelector('#changeText');
  const testList = document.querySelector('#testList');

  console.log('Elements found:', {
  title: !!mainTitle,
  text: !!demoText,
  buttons: !!changeTextBtn,
  list: !!testList
  });

  // 2. Change the page when the user clicks Change Text.
  changeTextBtn.addEventListener('click', () => {
    console.log('Change text button clicked');

    const messages = [
    'Text updated: this is how dynamic content works',
    'Text changed successfully',
    'Perfect for automation testing',
    'Changing messages dynamically...Really great code!'
  ];

  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  demoText.textContent = randomMessage;

  });


  const addBtn = document.querySelector('#addElement');
  addBtn.addEventListener('click', () => {
  const item = document.createElement('li');
  item.textContent = 'New test item';
  testList.appendChild(item);
  console.log(document.querySelectorAll('#testList li').length)

  });
});

