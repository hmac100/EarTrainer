
const button = document.getElementById('btn')
const displayContainer = document.getElementById('display-container')
const noteSelectContainer = document.querySelectorAll('#noteSelectContainer .hover-item')
const resultContainer = document.getElementById('result-container')
const noteDisplay = document.querySelector('.note')

// use fisher - yates for randomness

const noteArray = ['audio/A.mp3',
                   'audio/B.mp3',
                   'audio/C.mp3',
                   'audio/D.mp3',
                   'audio/E.mp3',
                   'audio/F.mp3',
                   'audio/G.mp3'
                   ]

let audio = null
let randomNote = null




function selectNote(){
  const randomIndex = Math.floor(Math.random() * noteArray.length)
   randomNote = noteArray[randomIndex]
   noteSelectContainer.forEach(n => n.classList.remove('disabled'));
   noteDisplay.textContent = '?'
   noteDisplay.classList.remove('correct-note')
   noteDisplay.classList.remove('wrong-note')
   resultContainer.textContent = ''

if(audio){
  audio.pause()
}

 audio = new Audio(randomNote);

   audio.play().catch(err => {
      console.error("Playback failed:", err);
    });

  // audio.volume = .3;
  console.log(randomNote)
}


 function stop() {
    audio.pause();
    audio.currentTime = 0;
  }

 
noteSelectContainer.forEach(note => {
  note.addEventListener('click', () => {
    if(!randomNote) return
    let selectedNote = note.dataset.value
    console.log(selectedNote);


    resultContainer.innerHTML = ''
     const result = document.createElement('div')

     const isCorrect = selectedNote === randomNote
     result.classList.add(isCorrect ? 'correct': 'wrong')
     result.textContent = isCorrect ? 'correct ✔️': `incorrect ❌ : it was ${randomNote.slice(6, -4)}`;
     resultContainer.appendChild(result)
      

if(isCorrect) {
 noteDisplay.classList.add('correct-note');
 noteDisplay.textContent = `${randomNote.slice(6, -4)}`

}
else {
 noteDisplay.classList.add('wrong-note');
 noteDisplay.textContent = selectedNote.slice(6, -4)

}
 noteSelectContainer.forEach(n => n.classList.add('disabled'));
  });
});



















  




















