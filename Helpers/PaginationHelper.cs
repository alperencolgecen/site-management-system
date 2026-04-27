namespace SiteYonetimSistemi.API.Helpers
{
    /// <summary>
    /// Pagination helper for creating paged results from data collections
    /// </summary>
    public static class PaginationHelper
    {
        /// <summary>
        /// Creates a paged result from a data collection
        /// </summary>
        /// <typeparam name="T">Type of data items</typeparam>
        /// <param name="data">Source data collection</param>
        /// <param name="sayfa">Current page number (1-based)</param>
        /// <param name="sayfaBoyutu">Items per page</param>
        /// <param name="toplamKayit">Total record count</param>
        /// <returns>Paged result with pagination metadata</returns>
        public static PagedResult<T> CreatePagedResult<T>(IEnumerable<T> data, int sayfa, int sayfaBoyutu, int toplamKayit)
        {
            // Ensure valid page number
            if (sayfa < 1) sayfa = 1;
            if (sayfaBoyutu < 1) sayfaBoyutu = 20;
            if (sayfaBoyutu > 100) sayfaBoyutu = 100; // Max page size limit

            var toplamSayfa = (int)Math.Ceiling((double)toplamKayit / sayfaBoyutu);

            // Ensure page doesn't exceed total pages
            if (sayfa > toplamSayfa && toplamSayfa > 0)
            {
                sayfa = toplamSayfa;
            }

            var sonrakiSayfaVar = sayfa < toplamSayfa;
            var oncekiSayfaVar = sayfa > 1;

            return new PagedResult<T>
            {
                Veri = data,
                Sayfa = sayfa,
                SayfaBoyutu = sayfaBoyutu,
                ToplamKayit = toplamKayit,
                ToplamSayfa = toplamSayfa,
                SonrakiSayfaVar = sonrakiSayfaVar,
                OncekiSayfaVar = oncekiSayfaVar
            };
        }

        /// <summary>
        /// Applies pagination to an IQueryable source
        /// </summary>
        /// <typeparam name="T">Type of data items</typeparam>
        /// <param name="query">Source queryable</param>
        /// <param name="sayfa">Current page number</param>
        /// <param name="sayfaBoyutu">Items per page</param>
        /// <returns>Query with skip/take applied</returns>
        public static IQueryable<T> ApplyPagination<T>(this IQueryable<T> query, int sayfa, int sayfaBoyutu)
        {
            if (sayfa < 1) sayfa = 1;
            if (sayfaBoyutu < 1) sayfaBoyutu = 20;
            if (sayfaBoyutu > 100) sayfaBoyutu = 100;

            return query.Skip((sayfa - 1) * sayfaBoyutu).Take(sayfaBoyutu);
        }

        /// <summary>
        /// Applies pagination to an IEnumerable source
        /// </summary>
        /// <typeparam name="T">Type of data items</typeparam>
        /// <param name="data">Source data</param>
        /// <param name="sayfa">Current page number</param>
        /// <param name="sayfaBoyutu">Items per page</param>
        /// <returns>Data with skip/take applied</returns>
        public static IEnumerable<T> ApplyPagination<T>(this IEnumerable<T> data, int sayfa, int sayfaBoyutu)
        {
            if (sayfa < 1) sayfa = 1;
            if (sayfaBoyutu < 1) sayfaBoyutu = 20;
            if (sayfaBoyutu > 100) sayfaBoyutu = 100;

            return data.Skip((sayfa - 1) * sayfaBoyutu).Take(sayfaBoyutu);
        }
    }

    /// <summary>
    /// Paged result container with pagination metadata
    /// </summary>
    /// <typeparam name="T">Type of data items</typeparam>
    public class PagedResult<T>
    {
        /// <summary>
        /// The data items for the current page
        /// </summary>
        public IEnumerable<T> Veri { get; set; } = new List<T>();

        /// <summary>
        /// Current page number (1-based)
        /// </summary>
        public int Sayfa { get; set; }

        /// <summary>
        /// Number of items per page
        /// </summary>
        public int SayfaBoyutu { get; set; }

        /// <summary>
        /// Total number of records across all pages
        /// </summary>
        public int ToplamKayit { get; set; }

        /// <summary>
        /// Total number of pages
        /// </summary>
        public int ToplamSayfa { get; set; }

        /// <summary>
        /// Indicates if there is a next page available
        /// </summary>
        public bool SonrakiSayfaVar { get; set; }

        /// <summary>
        /// Indicates if there is a previous page available
        /// </summary>
        public bool OncekiSayfaVar { get; set; }
    }
}
