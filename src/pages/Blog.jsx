import Header from '../components/layout/Header';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { getAssetUrl } from '../utils/asset';

const Blog = () => {
    const blogPosts = [
        {
            id: 1,
            image: getAssetUrl('blog/b1.jpg'),
            title: 'The Cotton Clothes',
            date: '13/01',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore.',
        },
        {
            id: 2,
            image: getAssetUrl('blog/b2.jpg'),
            title: 'How To Style A Quiff',
            date: '18/12',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore.',
        },
        {
            id: 3,
            image: getAssetUrl('blog/b3.jpg'),
            title: 'Must Have Skater Girl Items',
            date: '23/02',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore.',
        },
        {
            id: 4,
            image: getAssetUrl('blog/b4.jpg'),
            title: 'Runway Inspired Trends',
            date: '03/05',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore.',
        },
        {
            id: 5,
            image: getAssetUrl('blog/b6.jpg'),
            title: 'AW/20 Season Trends',
            date: '13/06',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore.',
        },
    ];

    return (
        <>
            <Header
                title="#ReadMore"
                subtitle="Read all case studies about our products!"
                variant="about"
            />

            <section id="blog" className="section-p1">
                {blogPosts.map((post) => (
                    <div className="blog_box" key={post.id}>
                        <div className="blog_img">
                            <img src={post.image} alt={post.title} />
                        </div>
                        <div className="blog_detaails">
                            <h4>{post.title}</h4>
                            <p>{post.description}</p>
                            <Link to="#">CONTINUE READING</Link>
                        </div>
                        <h1>{post.date}</h1>
                    </div>
                ))}
            </section>

            {/* Pagination */}
            <section id="Pagination" className="section-p1">
                <a href="#">1</a>
                <a href="#">2</a>
                <a href="#"><i className="fa-solid fa-arrow-right"></i></a>
            </section>

            {/* Newsletter */}
            <section id="newsLetter" className="section-p1 section-m1">
                <div className="newText">
                    <h4>Sign Up For Newsletters</h4>
                    <p>Get E-mail Updates About Our Latest Shop And <span>Special Offers</span></p>
                </div>
                <div className="form">
                    <input type="text" placeholder="Your Email Address" />
                    <Button variant="normal">Sign Up</Button>
                </div>
            </section>
        </>
    );
};

export default Blog;
