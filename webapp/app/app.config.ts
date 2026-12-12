export default defineAppConfig({
  ui: {
    colors: {
      primary: 'purple',
      secondary: 'orange',
      dark: 'black',
      purple: 'purple',
      white: 'white'
    },
    formField: {
      slots: {
        label:"block font-medium text-purple-400",
        labelWrapper: 'flex justify-start content-start items-start gap-1',
        error: 'mt-2 text-error',
        hint: 'text-muted',
      }
    }
  }
})
