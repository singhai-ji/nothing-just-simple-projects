
const body=document.querySelector('body')
const button=document.querySelectorAll('.rang')

button.forEach(function (rang){
    console.log(rang)
    rang.addEventListener('click' ,function(e){
        console.log(e)
        console.log(e.target)

        if (e.target.id==='grey') {
            body.style.backgroundColor=e.target.id
        }

        if (e.target.id==='blue') {
            body.style.backgroundColor=e.target.id
        }

        if (e.target.id==='black') {
            body.style.backgroundColor=e.target.id
        }

        if (e.target.id==='yellow') {
            body.style.backgroundColor=e.target.id
        }
    })

})

