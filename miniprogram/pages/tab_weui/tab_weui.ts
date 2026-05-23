
Component({
  data: {
    title: 'tab_weui示例',
    tabs: [
      { title: '标签1' },
      { title: '标签2' },
      { title: '标签3' }
    ],
    activeTab: 0
  },
  methods: {
    tabChange(e: any) {
      this.setData({
        activeTab: e.detail.current
      })
    }
  }
})