export default defineAppConfig({
  ui: {
    colors: {
      primary: 'purple',
      secondary: 'orange',
      dark: 'black'
    },
    formField: {
      slots: {
        label:"block font-medium text-purple-400",
        labelWrapper: 'flex justify-start content-start items-start gap-1',
      }
    }
  }
})
