import { beforeEach, describe, expect, it, vi } from 'vitest'

const firebase = vi.hoisted(() => ({
  initializeApp: vi.fn(() => ({ name: 'tarefex-app' })),
  getStorage: vi.fn(() => ({ bucket: 'tarefex.appspot.com' })),
  ref: vi.fn((_storage: unknown, path: string) => ({ path })),
  uploadBytes: vi.fn(),
  getDownloadURL: vi.fn(),
  deleteObject: vi.fn()
}))

vi.mock('firebase/app', () => ({ initializeApp: firebase.initializeApp }))
vi.mock('firebase/storage', () => ({
  getStorage: firebase.getStorage,
  ref: firebase.ref,
  uploadBytes: firebase.uploadBytes,
  getDownloadURL: firebase.getDownloadURL,
  deleteObject: firebase.deleteObject
}))

vi.stubGlobal('useRuntimeConfig', () => ({
  apiKey: 'api-key',
  authDomain: 'tarefex.firebaseapp.com',
  databaseURL: 'https://tarefex.firebaseio.com',
  projectId: 'tarefex',
  storageBucket: 'tarefex.appspot.com',
  messagingSenderId: '123456',
  appId: 'app-id',
  measurementId: 'G-TAREFEX'
}))

let storageService: typeof import('#server/services/storage.service') | undefined

const loadService = async () => {
  storageService ??= await import('#server/services/storage.service')
  return storageService
}

describe('storage.service', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('inicializa o firebase com o runtime config', async () => {
    await loadService()

    expect(firebase.initializeApp).toHaveBeenCalledWith(
      expect.objectContaining({
        apiKey: 'api-key',
        authDomain: 'tarefex.firebaseapp.com',
        databaseURL: 'https://tarefex.firebaseio.com',
        projectId: 'tarefex',
        storageBucket: 'tarefex.appspot.com',
        messagingSenderId: '123456',
        appId: 'app-id',
        measurementId: 'G-TAREFEX'
      })
    )
    expect(firebase.getStorage).toHaveBeenCalled()
  })

  it('envia o arquivo para images/ com metadados e retorna a url', async () => {
    const { uploadFile } = await loadService()
    const snapshot = { ref: { path: 'images/p1.123.png' } }
    firebase.uploadBytes.mockResolvedValue(snapshot)
    firebase.getDownloadURL.mockResolvedValue('https://cdn/p1.123.png')

    const file = new File(['conteudo'], 'p1.123.png', { type: 'image/png' })
    const url = await uploadFile({ id: 'p1', userId: 'u1' }, file)

    expect(url).toBe('https://cdn/p1.123.png')
    expect(firebase.ref).toHaveBeenCalledWith(expect.anything(), 'images/p1.123.png')
    expect(firebase.uploadBytes).toHaveBeenCalledWith(
      { path: 'images/p1.123.png' },
      file,
      expect.objectContaining({
        contentType: 'image/png',
        sourceName: 'p1.123.png',
        userId: 'u1',
        projectId: 'p1'
      })
    )
    expect(firebase.getDownloadURL).toHaveBeenCalledWith(snapshot.ref)
  })

  it('remove o arquivo a partir da url com caminho codificado', async () => {
    const { removeFile } = await loadService()
    firebase.deleteObject.mockResolvedValue(undefined)

    await removeFile(
      'https://firebasestorage.googleapis.com/v0/b/tarefex.appspot.com/o/images%2Fp1.123.png?alt=media&token=abc'
    )

    expect(firebase.ref).toHaveBeenCalledWith(expect.anything(), 'images/p1.123.png')
    expect(firebase.deleteObject).toHaveBeenCalledWith({ path: 'images/p1.123.png' })
  })

  it('remove o arquivo a partir da url com caminho simples', async () => {
    const { removeFile } = await loadService()
    firebase.deleteObject.mockResolvedValue(undefined)

    await removeFile('https://cdn.tarefex.com/images/p2.456.jpg?v=2')

    expect(firebase.deleteObject).toHaveBeenCalledWith({ path: 'images/p2.456.jpg' })
  })
})
