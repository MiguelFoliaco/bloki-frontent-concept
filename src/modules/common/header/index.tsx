
import { SwitchTheme } from '../../themes/components/switch-theme'
import { NotificationThumb } from '../notification'

export const Header = () => {
    return (
        <div className='w-full flex items-center gap-2'>
            <NotificationThumb />
            <SwitchTheme />
        </div>
    )
}
