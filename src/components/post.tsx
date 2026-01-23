import React from 'react'

function Post() {
  
  const names = ['Rishi', 'Raj']
  // eslint-disable-next-line react-hooks/purity
  const chooseName = Math.random() > 0.5 ? names[0] : names[1];

  return (
    <>
        <div>
            <p>{ chooseName }</p>
            <p>learning React.js</p>
        </div>
    </>
  )
}

export default Post
