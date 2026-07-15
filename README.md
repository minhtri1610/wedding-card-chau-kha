read me
sudo npm install -g vercel

cd ~/projects/react-wedding-card
npm run build

vercel login

Cách A - Deploy thư mục dist/ (file tĩnh):

bash
vercel deploy dist/ --prod
Cách B - Deploy cả dự án (Vercel tự build):

bash
vercel --prod