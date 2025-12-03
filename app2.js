function add(){
    let elements=document.querySelector('.elements')
    let newElement=document.createElement('h1')
    newElement.classList.add('text')
    newElement.textContent='new element'

    let red=document.querySelector('.red').value
    let green=document.querySelector('.green').value
    let blue=document.querySelector('.blue').value

    newElement.style.backgroundColor=`rgb(${red},${green},${blue})`
    // newElement.style.width=`${width}%`
    elements.appendChild(newElement)
}

const remove=()=>{
    text=document.querySelector('.text')
    text.remove()
}