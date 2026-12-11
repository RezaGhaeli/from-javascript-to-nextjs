// App.jsx · COMPONENT GALLERY (left by the UI team)
// Every component on its own, with FAKE data and buttons that only log.
// YOU (the Integration Lead) replace this file with the real app.
import MenuHeader from './components/MenuHeader.jsx'
import StatusMessage from './components/StatusMessage.jsx'
import AddItemForm from './components/AddItemForm.jsx'
import CategoryTabs from './components/CategoryTabs.jsx'
import MenuList from './components/MenuList.jsx'
import sampleMenu from './dev/sampleMenu.jsx'

export default function App() {
  return (
    <>
      <MenuHeader cafeName="Component Gallery" availableCount={2} />
      <main>
        <p className="gallery-note">
          Fake data only. Buttons log to the Console (F12). Nothing is saved.
        </p>

        <p className="gallery-label">StatusMessage · loading</p>
        <StatusMessage loading={true} error={null} />
        <p className="gallery-label">StatusMessage · error</p>
        <StatusMessage loading={false} error="Cannot load the menu: Network Error" />

        <div className="layout">
          <div className="side">
            <p className="gallery-label">AddItemForm</p>
            <AddItemForm
              categories={['Coffee', 'Tea', 'Bakery']}
              onAdded={(item) => console.log('onAdded', item)}
            />
          </div>
          <div>
            <p className="gallery-label">CategoryTabs</p>
            <CategoryTabs
              categories={['Coffee', 'Tea', 'Bakery']}
              active="All"
              onSelect={(tab) => console.log('onSelect', tab)}
            />
            <p className="gallery-label">MenuList + MenuItemCard</p>
            <MenuList
              items={sampleMenu}
              onUpdated={(item) => console.log('onUpdated', item)}
              onDeleted={(id) => console.log('onDeleted', id)}
            />
          </div>
        </div>
      </main>
    </>
  )
}
