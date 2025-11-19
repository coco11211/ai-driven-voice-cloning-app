import './UpdateNotification.css'

interface UpdateNotificationProps {
  downloaded: boolean
  onInstall: () => void
}

function UpdateNotification({ downloaded, onInstall }: UpdateNotificationProps) {
  return (
    <div className="update-notification">
      <div className="update-content">
        <div className="update-icon">
          {downloaded ? '✓' : '↓'}
        </div>
        <div className="update-text">
          <h4>
            {downloaded ? 'Update Ready' : 'Update Available'}
          </h4>
          <p>
            {downloaded
              ? 'A new version has been downloaded and is ready to install'
              : 'A new version is being downloaded in the background'
            }
          </p>
        </div>
        {downloaded && (
          <button className="btn btn-primary" onClick={onInstall}>
            Restart & Install
          </button>
        )}
      </div>
    </div>
  )
}

export default UpdateNotification
