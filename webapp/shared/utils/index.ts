/**
 * Fire and forget approach for when we dont need to handle the response or error
 */
export const fireAndForget = (promise: Promise<unknown>) => {
  promise.then(() => {}).catch(() => {})
}
