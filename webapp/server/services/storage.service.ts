import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { initializeApp } from "firebase/app";
const runtimeConfig = useRuntimeConfig()
const firebaseConfig = {
  apiKey: runtimeConfig.apiKey,
  authDomain: runtimeConfig.authDomain,
  databaseURL: runtimeConfig.databaseURL,
  projectId: runtimeConfig.projectId,
  storageBucket: runtimeConfig.storageBucket,
  messagingSenderId: runtimeConfig.messagingSenderId,
  appId: runtimeConfig.appId,
  measurementId: runtimeConfig.measurementId
};

const app = initializeApp(firebaseConfig);

const storage = getStorage(app);

export const uploadFile = async ({ id, userId }: { id: string, userId: string }, file: File): Promise<string> => {
  const metadata = {
    contentType: file.type,
    sourceName: file.name,
    userId,
    projectId: id,
    createdAt: Date.now()
  };

  const storageRef = ref(storage, 'images/' + file.name);
  // const uploadTask = uploadBytesResumable(storageRef, file, metadata);

  const snapshot = await uploadBytes(storageRef, file, metadata);
  const downloadURL = await getDownloadURL(snapshot.ref);

  return downloadURL;
}

export const removeFile = async (fileLink: string) => {
  const decodedUrl = decodeURI(fileLink);

  const removedLink = decodedUrl.split('/').pop() || '';
  const imageName = removedLink.split('?').shift()?.replace("images%2F", "")?.replace("images/", "");
  
  const storageRef = ref(storage, 'images/' + imageName);
  
  return deleteObject(storageRef);
}
