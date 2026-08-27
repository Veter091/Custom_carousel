document.addEventListener('DOMContentLoaded', function() {

    const buttonLeft = document.querySelector('.carousel-button.left')
    const buttonRight = document.querySelector('.carousel-button.right')
    const carouselSlide = document.querySelector('.carousel-slide')
    const carouselIndicator = document.querySelectorAll('.carousel-indicator li')


    let slideValue = document.querySelectorAll('.carousel-item').length
    let currentIndex = 0
    const slideToShow = 3
    const maxSlide = slideValue - slideToShow


    // Функция для перемещения слайдов
    function slideMove() {
        const slidesCount = slideShow(currentIndex)
        const wrapper = document.querySelector('.carousel-wrapper').offsetWidth
        const slideWidth = wrapper / slidesCount


        let offsetPx


        if (currentIndex === maxSlide && slidesCount === 2) {
            const visibleSlides = slidesCount
            const startIndex = slideValue - visibleSlides
            offsetPx = -(startIndex * slideWidth)
        }
        else {
            offsetPx = -(currentIndex * slideWidth)
        }


        carouselSlide.style.transform = `translateX(${offsetPx}px)`


        slideUpdateWidth(slidesCount)


        buttonLeft.disabled = currentIndex === 0
        buttonRight.disabled = currentIndex === maxSlide


        buttonLeft.style.opacity = currentIndex === 0 ? '0.5' : '1'
        buttonRight.style.opacity = currentIndex === maxSlide ? '0.5' : '1'
        buttonLeft.style.cursor = currentIndex === 0 ? 'default' : 'pointer'
        buttonRight.style.cursor = currentIndex === maxSlide ? 'default' : 'pointer'

        indicatorUpdate()
    }




    // Функция для показа двух или трех слайдов
    function slideShow(currentIndex) {
        if (currentIndex === 0) return 2

        if (currentIndex === maxSlide) return 2

        return 3
    }


    // Функция для пересчета ширины слайдов
    function slideUpdateWidth(slideCount) {
        const slideWidth = 100 / slideCount

        document.querySelectorAll('.carousel-item').forEach((elem) => {
            elem.style.flex = `0 0 ${slideWidth}%`
        })
    }



    // Функция для переключения индикаторов 
    function indicatorUpdate() {

        carouselIndicator.forEach((elem, index) => {
            elem.classList.remove('active')


            if (index === currentIndex) {
                elem.classList.add('active')
            }
        })
    }





    // Добавление обработчиков собитый на кнопки 
   buttonRight.addEventListener('click', () => {

    if (currentIndex < maxSlide) {
        currentIndex++
        slideMove()
        
    }
   })

   buttonLeft.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--
        slideMove()
        
    }
   })

   slideMove()

})