import Dexie from 'dexie'

class DreamDatabase extends Dexie {
  constructor() {
    super('DreamLibrary')
    
    this.version(1).stores({
      dreams: 'id, title, date, mood, *tags, createdAt, updatedAt'
    })
  }
}

const db = new DreamDatabase()

export default db
