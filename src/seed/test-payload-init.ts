import config from "@payload-config";
import { getPayload } from 'payload'

async function testInit() {
  console.log('Starting Payload initialization test...')
  console.log('Config loaded:', !!config)
  console.log('DB adapter:', (await config).db?.constructor?.name || 'Unknown')
  
  try {
    console.log('Calling getPayload...')
    const payload = await getPayload({ config })
    console.log('✅ Payload initialized successfully!')
    console.log('Payload version:', payload.versions || 'Unknown')
    console.log('Collections:', Object.keys(payload.collections || {}))
    
    // Try a simple query
    console.log('Testing database query...')
    const users = await payload.find({
      collection: 'users',
      limit: 1,
    })
    console.log('✅ Database query successful! Users count:', users.totalDocs)
    
  } catch (error) {
    console.error('❌ Payload initialization failed:')
    console.error(error)
    if (error instanceof Error) {
      console.error('Message:', error.message)
      console.error('Stack:', error.stack)
    }
  }
}

testInit()