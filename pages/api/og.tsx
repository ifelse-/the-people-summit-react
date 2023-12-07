import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';
 
export const config = {
  runtime: 'edge',
};
 
export default async function handler(request: NextRequest) {

    const { searchParams } = request.nextUrl;  
    const title:string = searchParams.get('title');
    const imageUrl:string = searchParams.get('imageUrl');
    const width:string = searchParams.get('width');

    return new ImageResponse(
        (
            <div
                style={{
                    fontSize: 128,
                    background: 'white',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <img
                    src={imageUrl}
                    alt={title}
                    style={{objectFit:"cover"}}
                />
            </div>
        ),
        {
            width: Number(width),
            height: 630,
        },
    );
}