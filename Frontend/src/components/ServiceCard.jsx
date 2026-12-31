import Icon from './Icon.jsx'

export default function ServiceCard({ title, description, deliverables = [], tags = [], icon, className = '' }) {
  return (
    <article className={`service-card ${className}`}>
      {icon && <Icon name={icon} size={22} />}
      <h3>{title}</h3>
      <p>{description}</p>
      {deliverables.length > 0 && (
        <ul className="service-deliverables">
          {deliverables.map(item => (
            <li key={item}>
              <Icon name="check" size={14} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {tags.length > 0 && (
        <ul className="service-tags" aria-label="Technologies">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      )}
    </article>
  )
}
