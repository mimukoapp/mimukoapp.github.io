// Keep the previous client available until the callable responds with its expected auth check.
async function ready() {
  try {
    if (sessionStorage.getItem('clinicTeam108') === 'ready') return true
    const response = await fetch('https://europe-west1-petloj-72431.cloudfunctions.net/clinicTeam', {
      method: 'POST', credentials: 'omit', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({data: {action:'list'}}), signal: AbortSignal.timeout(6000)
    })
    if (response.status !== 403 || (await response.json()).error?.status !== 'PERMISSION_DENIED') return false
    sessionStorage.setItem('clinicTeam108','ready')
    return true
  } catch { return false }
}
if (await ready()) await import('./clinica-Df1BUOx5.js')
else await import('./clinica-UNhNOPzi.js')
