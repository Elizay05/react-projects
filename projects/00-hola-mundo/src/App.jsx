import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard'


const users = [
    {
        userName: 'midudev',
        name: 'Miguel Ángel Duran',
        isFollowing: true
    },
    {
        userName: 'pheralb',
        name: 'Pablo Hernandez',
        isFollowing: false
    },
    {
        userName: 'elonmusk',
        name: 'Elon Musk',
        isFollowing: false
    },
    {
        userName: 'vxnder',
        name: 'Vanderhart',
        isFollowing: true
    }
]

export default function App() {
    const formatUserName = (userName) => `@${userName}`

  return (
    <section className='App'>
    {users.map(({userName, name, isFollowing}) => (
        <TwitterFollowCard 
            key={userName}
            userName={userName}
            initialIsFollowing={isFollowing}
        >
            {name}
        </TwitterFollowCard>
    ))}
    </section>
  )
}