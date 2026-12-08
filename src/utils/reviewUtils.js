export function countAllComments(reviews = []) {
  return reviews.reduce((acc, item) => {
    return acc + 1 + countAllComments(item.replies || []);
  }, 0);
}

export function addReplyToTree(reviews, targetId, newReply) {
  return reviews.map((review) => {
    if (review.id === targetId) {
      return {
        ...review,
        replies: [newReply, ...(review.replies || [])],
      };
    }
    if (review.replies && review.replies.length > 0) {
      return {
        ...review,
        replies: addReplyToTree(review.replies, targetId, newReply),
      };
    }
    return review;
  });
}

export function collectTrendingReviews(artifacts) {
  const all = [];
  artifacts.forEach((artifact) => {
    (artifact.reviews || []).forEach((r) => {
      all.push({
        ...r,
        artifactId: artifact.id,
        channel: artifact.channel,
      });
    });
  });
  return all.sort((a, b) => b.upvotes - a.upvotes).slice(0, 4);
}
