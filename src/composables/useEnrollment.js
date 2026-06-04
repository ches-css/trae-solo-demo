import { reactive } from 'vue'

export const enrollmentStore = reactive({
  visible: false,
  course: null,

  open(course) {
    this.course = course
    this.visible = true
  },

  close() {
    this.visible = false
    this.course = null
  }
})
