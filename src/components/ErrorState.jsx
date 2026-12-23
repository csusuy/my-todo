
function ErrorState({ message = '문제가 발생했습니다.' }) {
  return (
    <div className="error-state">
      <p>{message}</p>
    </div>
  )
}

export default ErrorState
