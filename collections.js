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

const eventRail = document.querySelector('#event-rail')
if (eventRail) {
  const controls = document.querySelector('.event-carousel-actions')
  const slides = [...eventRail.querySelectorAll('.enlarge')]
  const [previous, next] = controls.querySelectorAll('button')
  const status = controls.querySelector('span')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let active = -1

  function updateControls() {
    const step = slides[1].offsetLeft - slides[0].offsetLeft
    const index = Math.min(slides.length - 1, Math.round(eventRail.scrollLeft / step))
    if (index === active) return
    active = index
    status.textContent = (active + 1) + ' / ' + slides.length
    previous.setAttribute('aria-disabled', String(active === 0))
    next.setAttribute('aria-disabled', String(active === slides.length - 1))
  }

  function move(direction) {
    const slide = slides[active + direction]
    if (!slide) return
    eventRail.scrollTo({
      left: slide.offsetLeft - slides[0].offsetLeft,
      behavior: motion.matches ? 'instant' : 'smooth'
    })
  }

  previous.onclick = () => move(-1)
  next.onclick = () => move(1)
  eventRail.addEventListener('scroll', updateControls, { passive: true })
  window.addEventListener('resize', updateControls)
  updateControls()
  controls.hidden = false
}
