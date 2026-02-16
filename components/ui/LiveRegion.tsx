import { useEffect, useState } from 'react';

export function LiveRegion({ message }: { message: string }) {
    const [announcement, setAnnouncement] = useState('');

    useEffect(() => {
        if (message) {
            setAnnouncement(message);
            // Clear after a delay to allow re-announcement of same message if needed?
            // Actually screen readers usually handle updates.
        }
    }, [message]);

    return (
        <div className="sr-only" aria-live="polite" aria-atomic="true">
            {announcement}
        </div>
    );
}
