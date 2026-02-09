export default eventHandler(async (event) => {
  const body = await readBody(event)

  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1500))

  return {
    success: true,
    action: body.action,
    userId: body.userId
  }
})
