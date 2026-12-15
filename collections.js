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
      figure.querySelector('figcaption a').remove()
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
  const tiles = [...document.querySelectorAll('.enlarge')]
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
      viewer.querySelector('span').textContent = (position+1) + ' / ' + tiles.length + '  -  ' + tile.nextElementSibling.querySelector('strong').textContent
    }
    caption()
    photo.src = tile.href
  }
  tiles.forEach((tile,index) => tile.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    display(index)
    viewer.showModal()
  }))
  dismiss.onclick = () => viewer.close()
  prev.onclick = () => display(position-1)
  next.onclick = () => display(position+1)
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') prev.click()
    if (event.key === 'ArrowRight') next.click()
  }
}
