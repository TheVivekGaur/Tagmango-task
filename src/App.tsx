import { useEffect, useState } from 'react'
import FeedPostCard from './components/cards/FeedPostCard'
import SubscriberPostCard from './components/cards/SubscriberPostCard'
import Layout from './components/layout/Layout'
import { challengeDays, subscriberChecklist, subscriberPost, submissionPost } from './data/mock'

const App = () => {
  const [activeDay, setActiveDay] = useState(1)
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  return (
    <Layout
      days={challengeDays}
      activeDay={activeDay}
      isDarkMode={isDarkMode}
      onChangeDay={setActiveDay}
      onToggleTheme={() => setIsDarkMode((prev) => !prev)}
    >
      <FeedPostCard post={submissionPost} />
      <SubscriberPostCard post={subscriberPost} checklist={subscriberChecklist} />
    </Layout>
  )
}

export default App
