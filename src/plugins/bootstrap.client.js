import Collapse from 'bootstrap/js/dist/collapse.js'
import Dialog from 'bootstrap/js/dist/dialog.js'
import Drawer from 'bootstrap/js/dist/drawer.js'
import Menu from 'bootstrap/js/dist/menu.js'

export default defineNuxtPlugin(() => ({
  provide: { bootstrap: { Collapse, Dialog, Drawer, Menu } }
}))
