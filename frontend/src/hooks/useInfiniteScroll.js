import { useEffect } from 'react';

const useInfiniteScroll = (callback, hasMore) => {
    useEffect(() => {
        const handleScroll = () => {
            if (!hasMore) return;

            const bottom =
                window.innerHeight + window.scrollY >=
                document.body.offsetHeight - 200;

            if (bottom) callback();
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [callback, hasMore]);
};

export default useInfiniteScroll;
