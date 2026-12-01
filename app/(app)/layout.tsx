import {StoreClientProvider} from '@/store/components/context';
import {StoreClientWrapper} from '@/store/components/wrapper';
import CustomCursor from '@/components/custom-cursor';

export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="w-full">
             <CustomCursor />
            {children}
        </div>
    );
}