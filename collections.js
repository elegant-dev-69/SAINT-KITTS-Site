const localTitles = {
  'timothy-hill': 'Timothy Hill, Saint Kitts',
  basseterre: 'Basseterre, Saint Kitts',
  nevis: 'The coast of Nevis',
  'brimstone-hill': 'Brimstone Hill Fortress',
  charlestown: 'Charlestown, Nevis',
  'nevis-peak': 'Nevis Peak'
}

document.querySelectorAll('img[data-backup]').forEach(img => {
  function useBackup() {
    const path = img.dataset.backup
    if (!path) return
    delete img.dataset.backup
    const figure = img.closest('figure')
    if (figure) {
      const title = localTitles[path.slice(7, -4)]
      img.alt = title
      figure.querySelector('strong').textContent = title
      img.parentElement.href = path
      img.parentElement.setAttribute('aria-label', 'Enlarge ' + title)
    }
    img.src = path
  }
  img.addEventListener('error', useBackup, {once:true})
  if (img.complete && !img.naturalWidth) useBackup()
})

const viewer = document.querySelector('#viewer')
if (viewer && viewer.showModal) {
  let tiles = []
  const photo = viewer.querySelector('img')
  const [dismiss, prev, next] = viewer.querySelectorAll('button')
  let position = 0
  function display(index) {
    position = (index + tiles.length) % tiles.length
    const tile = tiles[position]
    const thumbnail = tile.querySelector('img')
    thumbnail.loading = 'eager'
    photo.alt = thumbnail.alt
    photo.onerror = () => {
      photo.onerror = null
      if (thumbnail.dataset.backup && !thumbnail.naturalWidth) thumbnail.dispatchEvent(new Event('error'))
      photo.alt = thumbnail.alt
      photo.src = thumbnail.src
      caption()
    }
    function caption() {
      const title = tile.nextElementSibling?.querySelector('strong')?.textContent || thumbnail.alt
      viewer.querySelector('span').textContent = (position + 1) + ' / ' + tiles.length + ' – ' + title
    }
    caption()
    photo.src = tile.href
  }
  document.querySelectorAll('[data-photo-collection]').forEach(collection => {
    const collectionTiles = [...collection.querySelectorAll('.enlarge')]
    collectionTiles.forEach((tile, index) => tile.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      tiles = collectionTiles
      display(index)
      viewer.showModal()
    }))
  })
  dismiss.onclick = () => viewer.close()
  prev.onclick = () => display(position-1)
  next.onclick = () => display(position+1)
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') prev.click()
    if (event.key === 'ArrowRight') next.click()
  }
}

const eventVideo = document.querySelector('.event-video video')
if (eventVideo && 'IntersectionObserver' in window) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let videoVisible = false
  let pausedByVisibility = false
  let pausedByVisitor = false

  function syncVideoPlayback() {
    if (!videoVisible || document.hidden || motion.matches) {
      if (!eventVideo.paused) {
        pausedByVisibility = true
        eventVideo.pause()
      }
    } else if (!pausedByVisitor && eventVideo.paused) {
      eventVideo.play().catch(() => {})
    }
  }

  eventVideo.addEventListener('pause', () => {
    if (!pausedByVisibility) pausedByVisitor = true
    pausedByVisibility = false
  })
  eventVideo.addEventListener('play', () => { pausedByVisitor = false })
  document.addEventListener('visibilitychange', syncVideoPlayback)
  motion.addEventListener('change', syncVideoPlayback)

  new IntersectionObserver(([entry]) => {
    videoVisible = entry.intersectionRatio >= 0.5
    syncVideoPlayback()
  }, { threshold: 0.5 }).observe(eventVideo)
}

const eventRail = document.querySelector('#event-rail')
if (eventRail) {
  const controls = document.querySelector('.event-carousel-actions')
  const slides = [...eventRail.querySelectorAll('.enlarge')]
  const [playback, previous, next] = controls.querySelectorAll('button')
  const status = controls.querySelector('span')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const hover = matchMedia('(hover: hover)')
  let active = -1
  let paused = motion.matches
  let railVisible = false

  function updateControls() {
    const step = slides[1].offsetLeft - slides[0].offsetLeft
    const index = Math.min(slides.length - 1, Math.round(eventRail.scrollLeft / step))
    if (index === active) return
    active = index
    status.textContent = (active + 1) + ' / ' + slides.length
    previous.setAttribute('aria-disabled', String(active === 0))
    next.setAttribute('aria-disabled', String(active === slides.length - 1))
  }

  function setPaused(value) {
    paused = value
    playback.dataset.paused = String(paused)
    playback.setAttribute('aria-label', paused ? 'Play featured photos' : 'Pause featured photos')
    status.setAttribute('aria-live', paused ? 'polite' : 'off')
  }

  function showSlide(index) {
    const slide = slides[index]
    const fromEnd = index === 0 && active === slides.length - 1
    eventRail.scrollTo({
      left: slide.offsetLeft - slides[0].offsetLeft,
      behavior: motion.matches || fromEnd ? 'instant' : 'smooth'
    })
  }

  function move(direction) {
    const index = active + direction
    if (!slides[index]) return
    setPaused(true)
    showSlide(index)
  }

  playback.onclick = () => setPaused(!paused)
  previous.onclick = () => move(-1)
  next.onclick = () => move(1)
  eventRail.addEventListener('scroll', updateControls, { passive: true })
  eventRail.addEventListener('focusin', () => setPaused(true))
  eventRail.addEventListener('pointerdown', () => setPaused(true))
  controls.addEventListener('focusin', event => {
    if (event.target !== playback) setPaused(true)
  })
  motion.addEventListener('change', event => {
    if (event.matches) setPaused(true)
  })
  window.addEventListener('resize', updateControls)

  new IntersectionObserver(([entry]) => {
    railVisible = entry.intersectionRatio >= 0.3
  }, { threshold: 0.3 }).observe(eventRail)
  window.setInterval(() => {
    if (paused || !railVisible || document.hidden || viewer?.open || (eventVideo && !eventVideo.paused) || (hover.matches && eventRail.matches(':hover'))) return
    showSlide((active + 1) % slides.length)
  }, 6000)

  setPaused(paused)
  updateControls()
  controls.hidden = false
}

const showMore = document.querySelector('.event-more')
if (showMore) {
  const extraPhotos = [...document.querySelectorAll('#event-grid .enlarge')].slice(6)
  if (extraPhotos.length) {
    extraPhotos.forEach(photo => { photo.hidden = true })
    showMore.hidden = false
    showMore.onclick = () => {
      extraPhotos.forEach(photo => { photo.hidden = false })
      showMore.hidden = true
      extraPhotos[0].focus()
    }
  }
}
