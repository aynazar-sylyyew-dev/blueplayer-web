import type { ReactNode } from 'react'

export default function Phone({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
    return (
        <div className="phone">
            <span className="phone-camera" aria-hidden="true" />
            <div className="phone-screen">
                <div className="phone-content">{children}</div>
            </div>
            {footer}
        </div>
    )
}