import useReveal from '../useReveal'

export default function Reveal({ children, className = '', as: Tag = 'div' }) {
  const [ref, visible] = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${visible ? 'in' : ''} ${className}`}>
      {children}
    </Tag>
  )
}
