import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'

export default function AuthCodeError() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="max-w-md w-full space-y-6 text-center">
                <div className="flex justify-center">
                    <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center">
                        <AlertCircle className="w-8 h-8 text-red-500" />
                    </div>
                </div>
                <h2 className="text-2xl font-bold">Authentication Error</h2>
                <p className="text-muted-foreground">
                    There was a problem signing you in. The code provided may have expired or is invalid.
                </p>
                <div className="flex gap-4 justify-center">
                    <Link href="/auth/signin">
                        <Button>Try Again</Button>
                    </Link>
                    <Link href="/">
                        <Button variant="outline">Back Home</Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
