document.addEventListener('DOMContentLoaded', function() {
    // Brand data with stories and posts
    const brands = [
        {
            id: 'nike',
            name: 'Nike',
            username: 'nike',
            location: 'Beaverton, Oregon',
            post: {
                image: 'images/brand post/nike post.jpg',
                likes: '2.3M',
                caption: 'Just launched our new Air Max collection. #JustDoIt',
                timePosted: '2 hours ago'
            }
        },
        {
            id: 'adidas',
            name: 'Adidas',
            username: 'adidas',
            location: 'Germany',
            post: {
                image: 'images/brand post/adidas post.png',
                likes: '1.8M',
                caption: 'Impossible is nothing. New collection dropping soon.',
                timePosted: '5 hours ago'
            }
        },
        {
            id: 'apple',
            name: 'Apple',
            username: 'apple',
            location: 'Cupertino, California',
            post: {
                image: 'images/brand post/apple post.jpg',
                likes: '5.7M',
                caption: 'Introducing the all-new MacBook Air. Thinner. Lighter. More powerful.',
                timePosted: '1 day ago'
            }
        },
        {
            id: 'samsung',
            name: 'Samsung',
            username: 'samsung',
            location: 'Seoul, South Korea',
            post: {
                image: 'images/brand post/samsung post.jpg',
                likes: '3.2M',
                caption: 'Galaxy Fold 5 - Unfold your world. #SamsungUnpacked',
                timePosted: '3 hours ago'
            }
        },
        {
            id: 'starbucks',
            name: 'Starbucks',
            username: 'starbucks',
            location: 'Seattle, WA',
            post: {
                image: 'images/brand post/starbucks post.jpg',
                likes: '982K',
                caption: 'Spring has sprung with our new seasonal drinks. Try them today!',
                timePosted: '6 hours ago'
            }
        },
        {
            id: 'zara',
            name: 'Zara',
            username: 'zara',
            location: 'Spain',
            post: {
                image: 'images/brand post/zara post.jpg',
                likes: '1.1M',
                caption: 'Spring/Summer collection now available in stores and online. #ZaraNew',
                timePosted: '1 day ago'
            }
        },
        {
            id: 'hm',
            name: 'H&M',
            username: 'hm',
            location: 'Stockholm, Sweden',
            post: {
                image: 'images/brand post/h&m post.jpg',
                likes: '765K',
                caption: 'Sustainable fashion for all. Shop our conscious collection today.',
                timePosted: '8 hours ago'
            }
        }
    ];
    
    // Generate brand stories
    const storiesContainer = document.getElementById('brand-stories');
    brands.forEach(brand => {
        const storyElement = document.createElement('div');
        storyElement.className = 'story';
        storyElement.dataset.brand = brand.id;
        storyElement.innerHTML = `
            <div class="story-border">
                <div class="story-avatar">
                    <img src="images/brands/${brand.id}.svg" alt="${brand.name}">
                </div>
            </div>
            <div class="story-username">${brand.name}</div>
        `;
        storiesContainer.appendChild(storyElement);
    });
    
    // Function to create post HTML
    function createPostHTML(brand) {
        return `
            <div class="post" data-brand="${brand.id}">
                <div class="post-header">
                    <div class="post-avatar">
                        <img src="images/brands/${brand.id}.svg" alt="${brand.name}">
                    </div>
                    <div>
                        <div class="post-username">${brand.username}</div>
                        <div class="post-location">${brand.location}</div>
                    </div>
                    <div class="post-options">
                        <i class="fa-solid fa-ellipsis"></i>
                    </div>
                </div>
                
                <div class="post-image">
                    <img src="${brand.post.image}" alt="${brand.name} post">
                </div>
                
                <div class="post-actions">
                    <div class="post-action">
                        <i class="fa-regular fa-heart"></i>
                    </div>
                    <div class="post-action">
                        <i class="fa-regular fa-comment"></i>
                    </div>
                    <div class="post-action">
                        <i class="fa-regular fa-paper-plane"></i>
                    </div>
                    <div class="post-action">
                        <i class="fa-regular fa-bookmark"></i>
                    </div>
                </div>
                
                <div class="post-content">
                    <div class="post-likes">${brand.post.likes} likes</div>
                    <div class="post-caption">
                        <span>${brand.username}</span> ${brand.post.caption}
                    </div>
                    <div class="post-time">${brand.post.timePosted}</div>
                </div>
            </div>
        `;
    }
    
    // Add click event for story circles
    const stories = document.querySelectorAll('.story');
    const postsContainer = document.getElementById('posts-container');
    const defaultPost = document.getElementById('default-post');
    
    stories.forEach(story => {
        story.addEventListener('click', function() {
            // Get brand ID from the clicked story
            const brandId = this.dataset.brand;
            const brand = brands.find(b => b.id === brandId);
            
            if (brand) {
                // Start the loading animation
                const storyBorder = this.querySelector('.story-border');
                storyBorder.classList.add('loading');
                
                // Mark as active
                stories.forEach(s => s.classList.remove('active'));
                this.classList.add('active');
                
                // Simulate story loading
                setTimeout(() => {
                    // Stop the loading animation
                    storyBorder.classList.remove('loading');
                    
                    // Mark as viewed
                    this.classList.add('viewed');
                    
                    // Replace posts container with this brand's post
                    defaultPost.style.display = 'none';
                    
                    // Remove any existing brand posts
                    const existingBrandPosts = document.querySelectorAll('.post[data-brand]');
                    existingBrandPosts.forEach(post => post.remove());
                    
                    // Create and append the new post
                    const postHTML = createPostHTML(brand);
                    postsContainer.insertAdjacentHTML('afterbegin', postHTML);
                    
                    // Add interactivity to the new post
                    addPostInteractivity();
                }, 1000); // 1 second of loading animation
            }
        });
    });
    
    // Function to add interactivity to posts
    function addPostInteractivity() {
        // Add click event for like buttons
        const likeButtons = document.querySelectorAll('.fa-heart');
        likeButtons.forEach(button => {
            button.addEventListener('click', function() {
                this.classList.toggle('fa-regular');
                this.classList.toggle('fa-solid');
                if (this.classList.contains('fa-solid')) {
                    this.style.color = '#ed4956';
                } else {
                    this.style.color = '';
                }
            });
        });
        
        // Add click event for bookmark button
        const bookmarkButtons = document.querySelectorAll('.fa-bookmark');
        bookmarkButtons.forEach(button => {
            button.addEventListener('click', function() {
                this.classList.toggle('fa-regular');
                this.classList.toggle('fa-solid');
            });
        });
    }
    
    // Initialize interactivity for the default post
    addPostInteractivity();
    
    // Add click event for follow buttons
    const followButtons = document.querySelectorAll('.follow-button');
    followButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent === 'Follow') {
                this.textContent = 'Following';
                this.style.color = '#a8a8a8';
            } else {
                this.textContent = 'Follow';
                this.style.color = '#0095f6';
            }
        });
    });
});