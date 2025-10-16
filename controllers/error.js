exports.pageNotFound=(req,res)=>{
res.status(404).render('404',{pageTitle:'404-page not found',currentPage:'404-page Not not Found'})};